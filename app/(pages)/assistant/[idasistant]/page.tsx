import { Box } from "@mui/material";
import React from "react";
import LeftPanel from "./leftpanel";
import ChatPanel from "./chatpanel";
import { AsisstantModel } from "../model";

async function getDetails(id: string) {
  let loading: boolean = true;
  let data: any = null;
  try {
    let url = process.env.URL + `/api/assistant/details?assistant_id=${id}`;
    const response = await fetch(url);
    if (response.status == 200) {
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

export default async function IdAsistant({
  params,
}: {
  params: { idasistant: string };
}) {
  const { data, loading } = await getDetails(params.idasistant);
  let dataAsis = data as AsisstantModel;

  return (
    <Box sx={{ m: 2 }}>
      <Box sx={{ display: "flex" }}>
        <LeftPanel model={dataAsis} />
        <ChatPanel model={dataAsis} />
      </Box>
    </Box>
  );
}
