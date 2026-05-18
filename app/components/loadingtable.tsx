import { Box, CircularProgress, TableCell, TableRow } from "@mui/material";
import React from "react";

type LoadingProps = {
  colspan: number;
};

export default function LoadingTable(props: LoadingProps) {
  const { colspan = 0 } = props; // set default props
  return (
    <TableRow>
      <TableCell colSpan={colspan} align="center">
        <Box
          sx={{
            width: "100%",
            display: "flex",
            height: 150,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <CircularProgress />
        </Box>
      </TableCell>
    </TableRow>
  );
}
