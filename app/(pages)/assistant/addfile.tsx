import { LoadingButton } from "@mui/lab";
import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
  FormControlLabel,
  Radio,
  RadioGroup,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import BrowserUpdatedIcon from "@mui/icons-material/BrowserUpdated";
import { toastSuccess, toastWarning } from "@/app/lib/global";

export default function AddFile(props: {
  open: boolean;
  onclose?: () => void;
  callback?: (val: boolean) => void;
  idasisten: string;
}) {
  const uploadInputRef = React.useRef<HTMLInputElement>(null);
  const [fileValue, setFileValue] = React.useState(null);
  const [fileNameValue, setFileNameValue] = React.useState("");
  const [valueRadio, setValueRadio] = useState("");
  const [loadingSave, setLoadingSave] = useState(false);
  const [listFile, setListFile] = useState<FileModel[]>([]);
  const [loadingFile, setLoadingFile] = useState(false);

  useEffect(() => {
    getDataFile();
  }, []);

  const getDataFile = async () => {
    setLoadingFile(true);
    try {
      const response = await fetch("/api/file", {
        next: { revalidate: 10 },
      });
      if (response.status === 200) {
        const jsondata = await response.json();
        setListFile(jsondata);
      }
      setLoadingFile(false);
    } catch (error) {
      console.log(error);
      setLoadingFile(false);
    }
  };

  const handleChangeInputFile = (event: any) => {
    let files = event.target.files[0];
    let filesize = files.size / 1000000;
    setFileNameValue(`${files.name} (${filesize} MB)`);
    setFileValue(files);
    setValueRadio("");
  };

  const handleClickFile = () => {
    uploadInputRef.current && uploadInputRef.current.click();
  };

  const handleChangeRadio = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValueRadio((event.target as HTMLInputElement).value);
    setFileNameValue("");
  };

  const eventSaveData = () => {
    if (fileNameValue !== "") postDataFile("file");
    if (valueRadio !== "") postDataFile("text");
  };

  const postDataFile = async (typefile: string) => {
    setLoadingSave(true);
    if (typefile == "text") {
      try {
        const response = await fetch("/api/assistant/file", {
          method: "POST",
          body: JSON.stringify({
            assistenid: props.idasisten,
            fileid: valueRadio,
          }),
        });
        if (response.status == 200) {
          toastSuccess("Add assistant file success");
          props.callback!(true);
        } else {
          console.log("Add assistant file invalid: ", response);
          toastWarning("Add assistant file invalid");
        }
        setLoadingSave(false);
      } catch (error) {
        console.log(error);
        setLoadingSave(false);
      }
    }
  };

  return (
    <Dialog open={props.open} onClose={props.onclose} fullWidth maxWidth="sm">
      <DialogTitle>Add Assistant File</DialogTitle>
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
        <Box pt={2}>
          <Divider>Or</Divider>
          <Stack direction="row" alignItems="center" spacing={2}>
            <DialogContentText sx={{ pb: 2, pt: 1 }}>
              Select file as list below
            </DialogContentText>
            {valueRadio !== "" && (
              <Button
                variant="outlined"
                size="small"
                onClick={() => setValueRadio("")}
              >
                Clear
              </Button>
            )}
          </Stack>

          <RadioGroup
            aria-label="ringtone"
            name="ringtone"
            value={valueRadio}
            onChange={handleChangeRadio}
          >
            {loadingFile ? (
              <Box sx={{ width: "100%", textAlign: "center" }}>
                <CircularProgress />
              </Box>
            ) : (
              listFile.map((option: FileModel) => (
                <FormControlLabel
                  value={option.id}
                  key={option.id}
                  control={<Radio />}
                  label={
                    <Typography>
                      {option.filename} (
                      <span style={{ color: "grey" }}>{option.id}</span>)
                    </Typography>
                  }
                />
              ))
            )}
          </RadioGroup>
        </Box>
      </DialogContent>
      <DialogActions sx={{ pr: 2.5 }}>
        <Button onClick={props.onclose}>Cancel</Button>
        <LoadingButton
          loading={loadingSave}
          onClick={eventSaveData}
          variant="contained"
        >
          Save
        </LoadingButton>
      </DialogActions>
    </Dialog>
  );
}
