import { tool } from "ai";
import { z } from "zod";

export const deleteUiTool = tool({
  description: `Delete (remove) a previously generated UI surface. Use this when the user wants to clear, remove, or replace an existing UI. Provide the surfaceId of the surface to delete.`,
  inputSchema: z.object({
    surfaceId: z
      .string()
      .describe("The surfaceId of the surface to delete"),
  }),
  execute: async ({ surfaceId }) => {
    return {
      surfaceId,
      a2uiMessages: [{ deleteSurface: { surfaceId } }],
      protocol: "a2ui",
      version: "v0.9",
    };
  },
});
