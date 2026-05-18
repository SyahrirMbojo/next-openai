"use client";

import {
  Avatar,
  Box,
  CircularProgress,
  Container,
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

type ChatModel = {
  role: string;
  content: string;
};

export default function Chat() {
  const [textChat, setTextChat] = useState("");
  const [listChat, setListChat] = useState<ChatModel[]>([]);
  const [loadingSend, setLoadingSend] = useState(false);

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
        fetchPostChat();
      }, 100);
    }
  };

  const fetchPostChat = async () => {
    const response = await fetch("/api/chat", {
      method: "POST",
      body: JSON.stringify({
        message: textChat,
      }),
    });

    if (response.status === 200) {
      const jsondata = await response.json();
      // console.log(jsondata);

      const newChat: ChatModel = {
        role: "AI",
        content: jsondata.message.content,
      };
      setListChat((oldlist) => [...oldlist, newChat]);
    }

    setTextChat("");
    setLoadingSend(false);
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
    <Container>
      <Paper
        elevation={5}
        sx={{
          pt: 2,
          pb: 2,
          pl: 5,
          pr: 5,
          mt: 2,
          mb: 2,
          borderRadius: 8,
        }}
      >
        <Box
          sx={{ mb: 1, height: "75vh", position: "relative", overflow: "auto" }}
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
                    <ListItem alignItems="flex-start">
                      <ListItemAvatar>
                        <Avatar>
                          {item.role === "Syahrir" ? "S" : <AssistantIcon />}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          item.role === "Syahrir" && (
                            <span style={{ fontWeight: "bold" }}>
                              {item.role}
                            </span>
                          )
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
                    {item.role === "AI" && (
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
    </Container>
  );
}
