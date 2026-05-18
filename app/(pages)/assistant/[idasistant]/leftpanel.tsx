import {
  Box,
  Chip,
  CircularProgress,
  Divider,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListSubheader,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import React from "react";
import { AsisstantModel, AsisstantTools } from "../model";
import { getTools } from "@/app/lib/global";

const drawerWidth = 450;

export default function LeftPanel(props: { model: AsisstantModel }) {
  const { model } = props;

  return (
    <Drawer
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          mt: 9,
          boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
          borderTopRightRadius: 10,
        },
      }}
      variant="permanent"
      anchor="left"
    >
      <Box sx={{ pb: 10 }}>
        {model == null ? (
          <Box sx={{ width: "100%", textAlign: "center", pt: 10 }}>
            <CircularProgress />
          </Box>
        ) : (
          <>
            <Typography variant="h6" component="div" sx={{ p: 2 }}>
              {model.name}
            </Typography>
            <Divider />
            <Stack direction="column" spacing={2.5} p={2} mt={2}>
              <TextField
                defaultValue={model.name}
                label="Name"
                InputLabelProps={{
                  shrink: true,
                }}
                InputProps={{
                  readOnly: true,
                }}
                helperText={model.id}
              />
              <TextField
                defaultValue={model.instructions}
                label="Instruction"
                multiline
                maxRows={5}
                InputLabelProps={{
                  shrink: true,
                }}
                InputProps={{
                  readOnly: true,
                }}
              />
              <TextField
                defaultValue={model.model}
                label="Model"
                InputLabelProps={{
                  shrink: true,
                }}
                InputProps={{
                  readOnly: true,
                }}
              />
              <List subheader={<ListSubheader>Tools</ListSubheader>}>
                {model.tools.map((row: AsisstantTools, index: number) => {
                  return (
                    <Box key={row.type}>
                      {index == 0 && <Divider />}
                      <ListItem>
                        <ListItemText primary={getTools(row.type)} />
                        <Switch edge="end" checked />
                      </ListItem>
                      <Divider />
                    </Box>
                  );
                })}
              </List>
              <Box>
                <Stack
                  direction="row"
                  spacing={2}
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <Typography sx={{ color: "grey", pl: 2, pb: 1.5 }}>
                    File
                  </Typography>
                </Stack>
                <Divider />
                <Stack
                  direction="row"
                  useFlexGap
                  flexWrap="wrap"
                  spacing={1.5}
                  pt={2}
                >
                  {model.file_ids.map((file: string) => (
                    <Chip key={file} label={file} />
                  ))}
                </Stack>
              </Box>
            </Stack>
          </>
        )}
      </Box>
    </Drawer>
  );
}
