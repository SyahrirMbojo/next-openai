import { LoadingButton } from "@mui/lab";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";
import React from "react";

export default function DialogConfirm(props: {
  open: boolean;
  onclose?: () => void;
  onyes?: () => void;
  loading: boolean;
  contentText: string;
}) {
  const {
    open = false,
    onclose,
    onyes,
    loading = false,
    contentText = "",
  } = props;
  return (
    <Dialog open={open} onClose={onclose!}>
      <DialogTitle>{"Confirmation?"}</DialogTitle>
      <DialogContent>
        <DialogContentText>{contentText}</DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onclose}>No</Button>
        <LoadingButton onClick={onyes} loading={loading}>
          Yes
        </LoadingButton>
      </DialogActions>
    </Dialog>
  );
}
