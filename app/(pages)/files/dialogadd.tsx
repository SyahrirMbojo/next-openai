"use client";

import {
  toastError,
  toastInfo,
  toastSuccess,
  toastWarning,
} from "@/app/lib/global";
import { LoadingButton } from "@mui/lab";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Stack,
  TextField,
} from "@mui/material";
import { useRouter } from "next/navigation";
import React, { FormEvent } from "react";
import BrowserUpdatedIcon from "@mui/icons-material/BrowserUpdated";

export default function DialogAdd() {
  const [open, setOpen] = React.useState(false);
  const [fileValue, setFileValue] = React.useState(null);
  const [fileNameValue, setFileNameValue] = React.useState("");
  const [loadingSave, setLoadingSave] = React.useState(false);

  const uploadInputRef = React.useRef<HTMLInputElement>(null);
  const router = useRouter();

  const handleClickAdd = () => {
    setFileNameValue("");
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleChangeInputFile = (event: any) => {
    let files = event.target.files[0];
    let filesize = files.size / 1000000;
    setFileNameValue(`${files.name} (${filesize} MB)`);
    setFileValue(files);
  };

  const handleClickFile = () => {
    uploadInputRef.current && uploadInputRef.current.click();
  };

  const handleClickSave = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (fileNameValue !== "") {
      setLoadingSave(true);
      try {
        const formData = new FormData();
        formData.append("file", fileValue!);

        const response = await fetch("/api/file", {
          method: "POST",
          body: formData,
        });

        if (response.status === 200) {
          toastSuccess("File uploaded successfully");
          setOpen(false);
          setLoadingSave(false);
          router.refresh();
        } else {
          console.log("Post file invalid response code: ", response.status);
          toastWarning("File uploaded invalid");
          setLoadingSave(false);
        }
      } catch (error) {
        console.log("Post file error: ", error);
        toastError("Upload file error");
        setLoadingSave(false);
      }
    } else {
      toastInfo("Please choose file to upload");
    }
  };

  return (
    <>
      <Button variant="contained" onClick={handleClickAdd}>
        Upload
      </Button>

      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <form onSubmit={handleClickSave}>
          <DialogTitle>Upload File</DialogTitle>
          <DialogContent dividers>
            <DialogContentText>
              Please choose file from your computer
            </DialogContentText>
            <Stack spacing={1} direction="row" alignItems="flex-start" mt={2}>
              <input
                ref={uploadInputRef}
                type="file"
                onChange={handleChangeInputFile}
                multiple
                hidden
              />
              <TextField
                value={fileNameValue}
                label="File"
                sx={{ flex: 1 }}
                multiline
                fullWidth
                size="small"
                InputProps={{
                  readOnly: true,
                }}
              />
              <Button
                onClick={handleClickFile}
                variant="outlined"
                endIcon={<BrowserUpdatedIcon />}
              >
                Choose
              </Button>
            </Stack>
          </DialogContent>
          <DialogActions sx={{ pr: 2.5 }}>
            <Button onClick={handleClose}>Cancel</Button>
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
    </>
  );
}
