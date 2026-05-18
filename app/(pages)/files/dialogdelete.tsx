"use client";

import { ButtonGroup, IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import React, { useState } from "react";
import DialogConfirm from "@/app/components/dialogconfirm";
import { toastError, toastSuccess, toastWarning } from "@/app/lib/global";
import { useRouter } from "next/navigation";

export default function DialogDelete(fileModel: FileModel) {
  const [openConfirm, setOpenConrifm] = React.useState(false);
  const [loadingDelete, setLoadingDelete] = React.useState(false);
  const [fileSelected, setFileSelected] = useState("");

  const router = useRouter();

  const handleOpenConfirm = (id: string) => {
    setOpenConrifm(true);
    setFileSelected(id);
  };

  const handleCloseConfirm = () => {
    setOpenConrifm(false);
  };

  const handleClickDelete = async () => {
    setLoadingDelete(true);
    try {
      const url = `/api/file?id=${fileSelected}`;
      const response = await fetch(url, {
        method: "DELETE",
      });
      if (response.status === 200) {
        toastSuccess("File deleted successfully");
        setOpenConrifm(false);
        setLoadingDelete(false);
        router.refresh();
      } else {
        toastWarning("File deleted invalid");
        setLoadingDelete(false);
      }
    } catch (error) {
      toastError("Delete file error");
      setLoadingDelete(false);
    }
  };

  return (
    <>
      <ButtonGroup size="small" aria-label="small button group">
        <IconButton
          onClick={() => handleOpenConfirm(fileModel.id)}
          aria-label="delete"
        >
          <DeleteIcon />
        </IconButton>
      </ButtonGroup>

      <DialogConfirm
        contentText={`Are you sure You want to delete this file ${fileModel.filename}?`}
        open={openConfirm}
        onclose={handleCloseConfirm}
        onyes={handleClickDelete}
        loading={loadingDelete}
      />
    </>
  );
}
