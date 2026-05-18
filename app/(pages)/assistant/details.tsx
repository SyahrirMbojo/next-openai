import { getTools, toastSuccess, toastWarning } from "@/app/lib/global";
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListSubheader,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import TerminalIcon from "@mui/icons-material/Terminal";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import { AsisstantModel, AsisstantTools, AssistantFile } from "./model";
import AddFile from "./addfile";
import DialogConfirm from "@/app/components/dialogconfirm";

export default function Details(props: {
  model?: AsisstantModel;
  onclose: () => void;
}) {
  const [openFile, setOpenFile] = useState(false);
  const [loadingFile, setLoadingFile] = useState(false);
  const [listfile, setListfile] = useState<AssistantFile[]>([]);

  const [openDelete, setOpenDelete] = useState(false);
  const [loadingDelete, setLoadingDelete] = useState(false);
  const [idSelected, setIdSelected] = useState("");

  useEffect(() => {
    getDatafile();
  }, [props.model?.id]);

  const getDatafile = async () => {
    setLoadingFile(true);
    try {
      const id = props.model!.id;
      const response = await fetch(`/api/assistant/file?assistant_id=${id}`);
      if (response.status == 200) {
        const jsondata = (await response.json()) as AssistantFile[];
        setListfile(jsondata);
      }
      setLoadingFile(false);
    } catch (error) {
      console.log(error);
      setLoadingFile(false);
    }
  };

  const handleAddFile = () => {
    setOpenFile(true);
  };

  const handleConfirmation = (id: string) => {
    setIdSelected(id);
    setOpenDelete(true);
  };

  const actionDelete = async () => {
    setLoadingDelete(true);
    try {
      const response = await fetch("/api/assistant/file", {
        method: "DELETE",
        body: JSON.stringify({
          assistenid: props.model!.id,
          fileid: idSelected,
        }),
      });
      if (response.status == 200) {
        toastSuccess("Delete assistant file success");
        setOpenDelete(false);
        getDatafile();
      } else {
        console.log("Delete file invalid: ", response);
        toastWarning("Delete assistant file invalid");
      }
      setLoadingDelete(false);
    } catch (error) {
      console.log(error);
      setLoadingDelete(false);
    }
  };

  return (
    <>
      <Box sx={{ pb: 10 }}>
        <Stack
          direction="row"
          spacing={2}
          justifyContent="space-between"
          alignItems="center"
          sx={{ p: 2 }}
        >
          <Stack
            direction="row"
            justifyContent="left"
            alignItems="center"
            spacing={1}
          >
            <IconButton onClick={props.onclose}>
              <CloseIcon />
            </IconButton>
            <Typography variant="h6" component="div">
              {props.model?.name}
            </Typography>
          </Stack>

          <Button
            variant="outlined"
            size="small"
            startIcon={<TerminalIcon />}
            href={`/assistant/${props.model!.id}`}
            target="_blank"
          >
            Test
          </Button>
        </Stack>
        <Divider />
        <Stack direction="column" spacing={2.5} p={2}>
          <TextField
            defaultValue={props.model?.name}
            label="Name"
            InputLabelProps={{
              shrink: true,
            }}
            InputProps={{
              readOnly: true,
            }}
            helperText={props.model?.id}
          />
          <TextField
            defaultValue={props.model?.instructions}
            label="Instruction"
            multiline
            maxRows={5}
            InputLabelProps={{
              shrink: true,
            }}
            InputProps={{
              readOnly: true,
            }}
          />
          <TextField
            defaultValue={props.model?.model}
            label="Model"
            InputLabelProps={{
              shrink: true,
            }}
            InputProps={{
              readOnly: true,
            }}
          />
          <List subheader={<ListSubheader>Tools</ListSubheader>}>
            {props.model?.tools.map((row: AsisstantTools, index: number) => {
              return (
                <Box key={row.type}>
                  {index == 0 && <Divider />}
                  <ListItem>
                    <ListItemText primary={getTools(row.type)} />
                    <Switch edge="end" checked />
                  </ListItem>
                  <Divider />
                </Box>
              );
            })}
          </List>
          <Box>
            <Stack
              direction="row"
              spacing={2}
              justifyContent="space-between"
              alignItems="center"
            >
              <Typography sx={{ color: "grey", pl: 2, pb: 1.5 }}>
                File
              </Typography>
              <Button
                startIcon={<AttachFileIcon />}
                size="small"
                onClick={handleAddFile}
              >
                Add
              </Button>
            </Stack>

            <Divider />
            <Stack
              direction="row"
              useFlexGap
              flexWrap="wrap"
              spacing={1.5}
              pt={2}
            >
              {loadingFile ? (
                <Box sx={{ width: "100%", textAlign: "center" }}>
                  <CircularProgress />
                </Box>
              ) : (
                listfile.map((file: AssistantFile) => (
                  <Chip
                    key={file.id}
                    label={file.id}
                    onDelete={() => handleConfirmation(file.id)}
                  />
                ))
              )}
            </Stack>
          </Box>
        </Stack>
      </Box>

      <DialogConfirm
        contentText={`Are you sure You want to delete this file?`}
        open={openDelete}
        onclose={() => setOpenDelete(false)}
        onyes={actionDelete}
        loading={loadingDelete}
      />

      {openFile && (
        <AddFile
          idasisten={props.model!.id}
          open={openFile}
          onclose={() => setOpenFile(false)}
          callback={(val) => {
            if (val) {
              setOpenFile(false);
              getDatafile();
            }
          }}
        />
      )}
    </>
  );
}
