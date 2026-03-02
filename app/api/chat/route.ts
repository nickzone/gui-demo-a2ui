import {
  createUIMessageStream,
  createUIMessageStreamResponse,
  streamText,
  convertToModelMessages,
  stepCountIs,
  UIMessage,
} from "ai";
import { getModel, tools, A2UI_SYSTEM_PROMPT } from "@/lib/agent";
import type { AppUIMessage } from "@/lib/a2ui/ui-message-types";

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const stream = createUIMessageStream<AppUIMessage>({
    execute: async ({ writer }) => {
      const result = streamText({
        model: getModel(),
        system: A2UI_SYSTEM_PROMPT,
        messages: await convertToModelMessages(messages),
        tools,
        stopWhen: stepCountIs(5),

        experimental_onToolCallStart: ({ toolCall }) => {
          if (toolCall.toolName === "generate_ui") {
            const input = toolCall.input as { surfaceId?: string };
            const surfaceId = input?.surfaceId || "generated_ui";
            writer.write({
              type: "data-a2ui",
              data: { startRendering: { surfaceId } },
            });
          }
        },

        onStepFinish: ({ toolResults }) => {
          for (const tr of toolResults) {
            const output = tr.output as Record<string, unknown>;
            if (output?.protocol === "a2ui" && Array.isArray(output.a2uiMessages)) {
              for (const msg of output.a2uiMessages) {
                writer.write({
                  type: "data-a2ui",
                  data: msg,
                });
              }
            }
          }
        },
      });

      writer.merge(result.toUIMessageStream());
    },
  });

  return createUIMessageStreamResponse({ stream });
}
