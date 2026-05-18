import {
  Box,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import React from "react";
import { convertBytes, convertTimestampToString } from "@/app/lib/global";
import LoadingTable from "@/app/components/loadingtable";
import DialogAdd from "./dialogadd";
import DialogDelete from "./dialogdelete";

async function getDataFile() {
  let loading: boolean = true;
  let data: any = null;
  try {
    let url = process.env.URL + "/api/file";
    const response = await fetch(url, {
      next: { revalidate: 0 },
    });
    if (response.status === 200) {
      const jsondata = await response.json();
      data = jsondata;
    }
  } catch (error) {
    console.log(error);
  } finally {
    loading = false;
  }
  return { data, loading };
}

export default async function Files() {
  let no: number = 1;
  const { data, loading } = await getDataFile();
  let listFile = data as FileModel[];

  return (
    <>
      <Box sx={{ m: 2 }}>
        <Paper elevation={5} sx={{ borderRadius: 3 }}>
          <Box sx={{ p: 3 }}>
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
            >
              <Typography variant="h5">Files</Typography>
              <DialogAdd />
            </Stack>
          </Box>

          <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
              <TableHead
                sx={{
                  "& .MuiTableCell-root": {
                    fontWeight: "bold",
                  },
                }}
              >
                <TableRow>
                  <TableCell>No</TableCell>
                  <TableCell>File Id</TableCell>
                  <TableCell>File Name</TableCell>
                  <TableCell>Purpose</TableCell>
                  <TableCell>Size</TableCell>
                  <TableCell>Date Created</TableCell>
                  <TableCell></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <LoadingTable colspan={6} />
                ) : (
                  listFile.length > 0 &&
                  listFile.map((file: FileModel) => (
                    <TableRow
                      key={file.filename}
                      sx={{
                        "&:last-child td, &:last-child th": { border: 0 },
                      }}
                      hover
                    >
                      <TableCell component="th" scope="row">
                        {no++}
                      </TableCell>
                      <TableCell>{file.id}</TableCell>
                      <TableCell>{file.filename}</TableCell>
                      <TableCell>{file.purpose}</TableCell>
                      <TableCell>{convertBytes(file.bytes)}</TableCell>
                      <TableCell>
                        {convertTimestampToString(file.created_at)}
                      </TableCell>
                      <TableCell align="right">
                        <DialogDelete {...file} />
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Box>
    </>
  );
}
