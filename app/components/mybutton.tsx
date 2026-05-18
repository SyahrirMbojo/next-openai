import { Button } from "@mui/material";
import React from "react";

interface Props {
  title: string;
}

export default function MyButton(props: Props) {
  return <Button variant="contained">{props.title}</Button>;
}
