"use client";

import {
  Avatar,
  Box,
  Button,
  CircularProgress,
  Divider,
  IconButton,
  InputAdornment,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import React, { useState } from "react";
import SendIcon from "@mui/icons-material/Send";
import AssistantIcon from "@mui/icons-material/Assistant";
import { AsisstantModel } from "../model";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import CancelIcon from "@mui/icons-material/Cancel";

type ChatModel = {
  role: string;
  content: string;
};

export default function ChatPanel(props: { model: AsisstantModel }) {
  const { model } = props;

  const [textChat, setTextChat] = useState("");
  const [listChat, setListChat] = useState<ChatModel[]>([]);
  const [loadingSend, setLoadingSend] = useState(false);
  const [valThreadId, setValThreadId] = useState("");

  const onChangeChat = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTextChat(event.target.value);
  };

  const postChat = () => {
    if (textChat.length > 0) {
      setLoadingSend(true);
      const newChat: ChatModel = {
        role: "Syahrir",
        content: textChat,
      };
      setListChat([...listChat, newChat]);

      setTimeout(() => {
        if (listChat.length > 0) {
          sendChatSecond();
        } else {
          sendChatFirst();
        }
      }, 100);
    }
  };

  const sendChatFirst = async () => {
    // create thread and run
    const response = await fetch("/api/thread/run", {
      method: "POST",
      body: JSON.stringify({
        assistantid: model.id,
        message: textChat,
      }),
    });
    if (response.status === 200) {
      const jsondata = await response.json();
      setTimeout(() => {
        setValThreadId(jsondata.thread_id);
        getRunStep(jsondata.thread_id, jsondata.id);
      }, 1000);
    }
  };

  const sendChatSecond = async () => {
    // create message
    await fetch("/api/message", {
      method: "POST",
      body: JSON.stringify({
        threadid: valThreadId,
        message: textChat,
      }),
    });

    // run thread
    const response = await fetch("/api/run", {
      method: "POST",
      body: JSON.stringify({
        threadid: valThreadId,
        assistantid: model.id,
      }),
    });

    if (response.status === 200) {
      const jsondata = await response.json();
      setTimeout(() => {
        getRunStep(jsondata.thread_id, jsondata.id);
      }, 1000);
    }
  };

  const getRunStep = async (threadid: string, runid: string) => {
    try {
      let url = `/api/run?threadid=${threadid}&runid=${runid}`;
      const response = await fetch(url, { method: "GET" });
      if (response.status == 200) {
        const jsondata = await response.json();
        console.log("json step: ", jsondata.data);
        const listStep: [] = jsondata.data;

        listStep.forEach((item: any) => {
          let stepType = item.type;
          if (stepType === "tool_calls") {
            let stepDetail = item.step_details.tool_calls;
            if (stepDetail[0].type === "code_interpreter") {
              let toolcalls = stepDetail[0].code_interpreter;
              if (toolcalls.input !== "") {
                const newChat: ChatModel = {
                  role: "",
                  content: toolcalls.input,
                };
                setListChat((oldlist) => [...oldlist, newChat]);
              }
            }
          }
        });

        if (jsondata.data[0].status == "completed") {
          getMessage(threadid, runid);
        } else {
          // when step status in progress than run again
          getRunStep(threadid, runid);
        }
      }
    } catch (error) {
      console.log(error);
      setTextChat("");
      setLoadingSend(false);
    }
  };

  const getMessage = async (threadid: string, runid: string) => {
    try {
      const response = await fetch(
        `/api/message?threadid=${threadid}&runid=${runid}`
      );
      console.log("message: ", response);
      if (response.status == 200) {
        const jsondata = await response.json();
        console.log("json message: ", jsondata);
        const newChat: ChatModel = {
          role: model.name,
          content: jsondata.text.value,
        };
        setListChat((oldlist) => [...oldlist, newChat]);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setTextChat("");
      setLoadingSend(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.code === "Enter") {
      postChat();
    }
  };

  const handleSendChat = () => {
    postChat();
  };

  return (
    <>
      <Paper
        component="main"
        elevation={5}
        sx={{
          flexGrow: 1,
          pt: 2,
          pb: 2,
          pl: 5,
          pr: 5,
          borderRadius: 5,
        }}
      >
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          pb={1}
        >
          <Typography>
            Thread <span style={{ color: "grey" }}>- {valThreadId}</span>
          </Typography>
          <Stack direction="row" spacing={1}>
            <Button variant="outlined" size="small" startIcon={<CancelIcon />}>
              Cancel
            </Button>
            <Button
              variant="outlined"
              size="small"
              startIcon={<ClearAllIcon />}
            >
              Clear
            </Button>
          </Stack>
        </Stack>
        <Divider />
        <Box
          sx={{
            pt: 1.5,
            mb: 1,
            height: "70vh",
            position: "relative",
            overflow: "auto",
          }}
        >
          <List
            sx={{
              width: "100%",
              bgcolor: "background.paper",
            }}
          >
            {listChat.length > 0 ? (
              listChat.map((item: ChatModel) => {
                return (
                  <>
                    <ListItem key={item.content} alignItems="flex-start">
                      {item.role !== "" && (
                        <ListItemAvatar>
                          <Avatar>
                            {item.role === "Syahrir" ? "S" : <AssistantIcon />}
                          </Avatar>
                        </ListItemAvatar>
                      )}
                      <ListItemText
                        primary={
                          <span style={{ fontWeight: "bold" }}>
                            {item.role}
                          </span>
                        }
                        secondary={
                          <React.Fragment>
                            <Typography
                              sx={{ display: "inline" }}
                              component="span"
                              variant="body2"
                              color="text.primary"
                            >
                              {item.content}
                            </Typography>
                          </React.Fragment>
                        }
                      />
                    </ListItem>
                    {item.role === model.name && (
                      <Divider variant="inset" component="li" />
                    )}
                  </>
                );
              })
            ) : (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mt: 30,
                }}
              >
                <Stack
                  direction="column"
                  justifyContent="center"
                  alignItems="center"
                >
                  <Typography variant="h5" component="div">
                    Chat is empty
                  </Typography>
                  <Typography sx={{ color: "grey" }}>
                    Please enter a promp below
                  </Typography>
                </Stack>
              </Box>
            )}
          </List>
        </Box>

        <Box sx={{ height: "8vh" }}>
          <Divider />
          <Box sx={{ p: 1.2 }}>
            <Stack direction="row" spacing={1} justifyContent="center">
              <TextField
                fullWidth
                placeholder="Enter a prompt here... "
                autoComplete="off"
                value={textChat}
                onChange={onChangeChat}
                onKeyDown={handleKeyDown}
                disabled={loadingSend && true}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      {loadingSend && <CircularProgress />}
                    </InputAdornment>
                  ),
                  sx: {
                    borderRadius: 8,
                  },
                }}
              />
              <IconButton
                color="primary"
                onClick={handleSendChat}
                disabled={textChat.length > 0 ? false : true}
              >
                {loadingSend ? <CircularProgress /> : <SendIcon />}
              </IconButton>
            </Stack>
          </Box>
        </Box>
      </Paper>
    </>
  );
}
