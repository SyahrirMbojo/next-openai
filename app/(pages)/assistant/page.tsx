"use client";

import {
  Box,
  Button,
  ButtonGroup,
  CSSObject,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  FormGroup,
  IconButton,
  Link,
  Paper,
  Stack,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Theme,
  Typography,
  styled,
} from "@mui/material";
import MuiDrawer from "@mui/material/Drawer";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import React, { FormEvent, useEffect, useState } from "react";
import {
  convertTimestampToString,
  toastError,
  toastSuccess,
  toastWarning,
} from "@/app/lib/global";
import LoadingTable from "@/app/components/loadingtable";
import { LoadingButton } from "@mui/lab";
import DialogConfirm from "@/app/components/dialogconfirm";
import { AsisstantModel } from "./model";
import Details from "./details";

const drawerWidth = 450;

const openedMixin = (theme: Theme): CSSObject => ({
  width: drawerWidth,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: "hidden",
  marginTop: 70,
  borderTopLeftRadius: 10,
  borderBottomLeftRadius: 10,
});

const closedMixin = (theme: Theme): CSSObject => ({
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: "hidden",
  whiteSpace: "nowrap",
  width: 0,
  marginTop: 70,
  borderTopLeftRadius: 10,
  borderBottomLeftRadius: 10,
});

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  width: drawerWidth,
  flexShrink: 0,
  boxSizing: "border-box",
  ...(open && {
    ...openedMixin(theme),
    "& .MuiDrawer-paper": {
      ...openedMixin(theme),
      boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
    },
  }),
  ...(!open && {
    ...closedMixin(theme),
    "& .MuiDrawer-paper": {
      ...closedMixin(theme),
      boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
    },
  }),
}));

export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [listData, setListData] = useState<AsisstantModel[]>([]);

  const [openSave, setOpenSave] = useState(false);
  const [loadingSave, setLoadingSave] = useState(false);

  const [textName, setTextName] = useState("");
  const [textInstructions, setTextInstructions] = useState("");
  const [switchCode, setSwitchCode] = useState(false);
  const [switchRetrieval, setSwitchRetrieval] = useState(false);
  const [itemSelected, setItemSelected] = useState<AsisstantModel>();
  const [idSelected, setIdSelected] = useState("");

  const [openDelete, setOpenDelete] = useState(false);
  const [loadingDelete, setLoadingDelete] = useState(false);

  let no: number = 1;

  useEffect(() => {
    getDataAssistant();
  }, []);

  const getDataAssistant = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/assistant");
      if (response.status === 200) {
        const jsondata = await response.json();
        setListData(jsondata);
      }
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  const handleCreateAssistant = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (textName !== "" && textInstructions !== "") {
      try {
        setLoadingSave(true);
        let typeAssis = "";
        if (switchCode && switchRetrieval)
          typeAssis = "code_interpreter,retrieval";
        if (switchCode && !switchRetrieval) typeAssis = "code_interpreter";
        if (!switchCode && switchRetrieval) typeAssis = "retrieval";

        let bodydata = {
          name: textName,
          instructions: textInstructions,
          type: typeAssis,
        };

        const response = await fetch("/api/assistant", {
          method: "POST",
          body: JSON.stringify(bodydata),
        });
        if (response.status === 200) {
          toastSuccess("Assistant created successfully");
          setOpenSave(false);
          getDataAssistant();
        } else {
          console.log("Create assistant invalid: ", response.status);
          toastWarning("Assistant created invalid");
        }

        setLoadingSave(false);
      } catch (error) {
        console.log(error);
        setLoadingSave(false);
        toastError("Create assistant error");
      }
    } else {
      toastWarning("Please enter name and instruction");
    }
  };

  const handleOpenDrawer = (item: AsisstantModel) => {
    setItemSelected(item);
    setOpen(true);
  };

  const handleOpenDialog = () => {
    setTextName("");
    setTextInstructions("");
    setSwitchCode(false);
    setSwitchRetrieval(false);
    setOpenSave(true);
  };

  const handleCloseDialog = () => {
    setOpenSave(false);
  };

  const handleClickDelete = (id: string) => {
    setOpenDelete(true);
    setIdSelected(id);
  };

  const actionDelete = async () => {
    setLoadingDelete(true);
    try {
      let url = `/api/assistant?id=${idSelected}`;
      const response = await fetch(url, {
        method: "DELETE",
      });
      if (response.status == 200) {
        toastSuccess("Assistant deleted successfully");
        setOpenDelete(false);
        getDataAssistant();
      } else {
        console.log("Delete assistant invalid with code: ", response.status);
        toastWarning("Assistant deleted invalid");
      }
      setLoadingDelete(false);
    } catch (error) {
      console.log(error);
      toastError("Delete assistant error");
      setLoadingDelete(false);
    }
  };

  return (
    <>
      <Box sx={{ m: 2 }}>
        <Box sx={{ display: "flex" }}>
          <Paper
            component="main"
            elevation={5}
            sx={{
              flexGrow: 1,
              bgcolor: "background.default",
              borderRadius: 3,
            }}
          >
            <Box sx={{ p: 3 }}>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >
                <Typography variant="h5">Assistant</Typography>
                <Button variant="contained" onClick={handleOpenDialog}>
                  Create Assistant
                </Button>
              </Stack>
            </Box>

            <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
              <Table>
                <TableHead
                  sx={{
                    "& .MuiTableCell-root": {
                      fontWeight: "bold",
                    },
                  }}
                >
                  <TableRow>
                    <TableCell>No</TableCell>
                    <TableCell>Name</TableCell>
                    <TableCell>Instructions</TableCell>
                    <TableCell>ID</TableCell>
                    <TableCell>Date Created</TableCell>
                    <TableCell></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {loading ? (
                    <LoadingTable colspan={5} />
                  ) : (
                    listData.length > 0 &&
                    listData.map((assis: AsisstantModel) => (
                      <TableRow
                        key={assis.id}
                        sx={{
                          "&:last-child td, &:last-child th": { border: 0 },
                        }}
                        hover
                      >
                        <TableCell component="th" scope="row">
                          {no++}
                        </TableCell>
                        <TableCell>
                          <Link
                            underline="none"
                            component="button"
                            variant="body2"
                            sx={{ textAlign: "left" }}
                            onClick={() => handleOpenDrawer(assis)}
                          >
                            {assis.name}
                          </Link>
                        </TableCell>
                        <TableCell>{assis.instructions}</TableCell>
                        <TableCell>{assis.id}</TableCell>
                        <TableCell>
                          {convertTimestampToString(assis.created_at)}
                        </TableCell>
                        <TableCell align="right">
                          <ButtonGroup
                            size="small"
                            aria-label="small button group"
                          >
                            <IconButton aria-label="edit">
                              <EditIcon />
                            </IconButton>
                            <IconButton
                              onClick={() => handleClickDelete(assis.id)}
                              aria-label="delete"
                            >
                              <DeleteIcon />
                            </IconButton>
                          </ButtonGroup>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>

          <Drawer open={open} variant="permanent" anchor="right">
            {open && (
              <Details model={itemSelected} onclose={() => setOpen(false)} />
            )}
          </Drawer>
        </Box>
      </Box>

      <Dialog
        open={openSave}
        onClose={handleCloseDialog}
        fullWidth
        maxWidth="sm"
      >
        <form onSubmit={handleCreateAssistant}>
          <DialogTitle>New Assistant</DialogTitle>
          <DialogContent dividers>
            <Stack direction="column" spacing={2} pt={2}>
              <TextField
                value={textName}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setTextName(e.target.value)
                }
                label="Name"
                fullWidth
                size="small"
              />
              <TextField
                value={textInstructions}
                label="Instructions"
                multiline
                fullWidth
                rows={4}
                size="small"
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setTextInstructions(e.target.value)
                }
              />
              <Typography sx={{ color: "grey" }}>Tools</Typography>
              <FormGroup>
                <FormControlLabel
                  checked={switchCode}
                  control={<Switch />}
                  label="Code Interpreter"
                  onChange={(e: React.SyntheticEvent, check: boolean) =>
                    setSwitchCode(check)
                  }
                />
                <FormControlLabel
                  checked={switchRetrieval}
                  control={<Switch />}
                  label="Retrieval"
                  onChange={(e: React.SyntheticEvent, check: boolean) =>
                    setSwitchRetrieval(check)
                  }
                />
              </FormGroup>
            </Stack>
          </DialogContent>
          <DialogActions sx={{ pr: 2.5 }}>
            <Button onClick={handleCloseDialog}>Cancel</Button>
            <LoadingButton
              type="submit"
              variant="contained"
              loading={loadingSave}
            >
              Save
            </LoadingButton>
          </DialogActions>
        </form>
      </Dialog>

      <DialogConfirm
        contentText={`Are you sure You want to delete this id=${idSelected} assistant?`}
        open={openDelete}
        onclose={() => setOpenDelete(false)}
        onyes={actionDelete}
        loading={loadingDelete}
      />
    </>
  );
}
