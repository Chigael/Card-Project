export type Data = {
  name: string;
  institution: string;
  personalLine: string;
  badge: string;
};

export type ExportState =
  | "idle"
  | "loading"
  | "done"
  | "error";
