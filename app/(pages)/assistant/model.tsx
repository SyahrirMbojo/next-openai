export type AsisstantModel = {
  id: string;
  name: string;
  instructions: string;
  created_at: number;
  model: string;
  tools: AsisstantTools[];
  file_ids: [];
};

export type AsisstantTools = {
  type: string;
};

export type AssistantFile = {
  id: string;
  created_at: number;
};
