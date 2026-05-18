import { Stack, Typography } from "@mui/material";
import React from "react";

export default function Dashboard() {
  return (
    <Stack sx={{ textAlign: "center", mt: 10 }}>
      <Typography variant="h1" sx={{ mb: 2 }}>
        AI . KU
      </Typography>
      <Typography variant="h5">Explore AI with OpenAI</Typography>
    </Stack>
  );
}
