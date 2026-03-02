import { UIMessage } from "ai";
import { A2UIMessage } from "./types";

export type A2UIDataTypes = {
  a2ui: A2UIMessage;
};

export type AppUIMessage = UIMessage<unknown, A2UIDataTypes>;
