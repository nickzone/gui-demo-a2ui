import { tool } from "ai";
import { z } from "zod";

export const generateUiTool = tool({
  description: `Generate a dynamic UI by providing a flat component tree and optional initial data.

You provide:
1. "surfaceId" - a unique identifier for this UI surface
2. "components" - a flat adjacency-list array of component objects. Each object MUST have "id" and "component" fields, plus component-specific props. There MUST be exactly one component with id "root".
3. "dataModel" (optional) - initial data for two-way binding, with "path" (JSON Pointer like "/form") and "value" (the initial data object).

Available component types:
- Layout: Row (children, align, justify), Column (children, align, justify, weight), List (children)
- Display: Text (text, variant: h1/h2/h3/h4/h5/caption/body), Image (url, alt), Icon (name: mail/check/star/heart/home/search/settings/user/plus/trash/edit/send/phone/map/calendar/clock), Divider (axis: horizontal/vertical)
- Interactive: Button (child, variant: primary/secondary/text, action: {event: {name, context}}), TextField (label, value: {path}, variant: shortText/longText/number/date/obscured), CheckBox (label, value: {path}), Slider (value: {path}, min, max, step, label), ChoicePicker (options: [{label, value}], value: {path}, variant: mutuallyExclusive/multiSelect)
- Container: Card (child), Tabs (tabItems: [{title, child}]), Modal (entryPointChild, contentChild)

Rules:
1. Every component tree MUST have a component with id "root"
2. Containers reference children by their string ID
3. Use {path: "/some/path"} for data-bound values paired with dataModel
4. Use meaningful IDs like "header_text", "submit_btn"`,
  inputSchema: z.object({
    surfaceId: z
      .string()
      .describe("Unique surface identifier")
      .default("generated_ui"),
    components: z
      .array(
        z
          .object({
            id: z.string().describe("Unique component ID, must include one 'root'"),
            component: z.string().describe("Component type name, e.g. Text, Button, Card, Column, Row"),
          })
          .passthrough()
      )
      .describe("Flat adjacency-list array of UI components"),
    dataModel: z
      .object({
        path: z.string().describe("JSON Pointer for the data root, e.g. /form"),
        value: z.unknown().describe("Initial data value"),
      })
      .optional()
      .describe("Optional initial data model for two-way binding"),
  }),
  execute: async ({ surfaceId, components, dataModel }) => {
    const a2uiMessages: Record<string, unknown>[] = [
      { createSurface: { surfaceId, catalogId: "basic" } },
      { updateComponents: { surfaceId, components } },
    ];
    if (dataModel) {
      a2uiMessages.push({
        updateDataModel: { surfaceId, path: dataModel.path, value: dataModel.value },
      });
    }
    return {
      surfaceId,
      a2uiMessages,
      protocol: "a2ui",
      version: "v0.9",
    };
  },
});
