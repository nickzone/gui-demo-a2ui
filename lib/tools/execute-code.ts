import { tool } from "ai";
import { z } from "zod";

export const executeCodeTool = tool({
  description:
    "Execute Python code in a secure E2B sandbox. Use this when the user wants to run code, compute results, or process data. Returns the execution output including stdout, stderr, and any results.",
  inputSchema: z.object({
    code: z.string().describe("The Python code to execute"),
    language: z
      .enum(["python", "javascript"])
      .describe("Programming language")
      .default("python"),
  }),
  execute: async ({ code, language }) => {
    // Try to use E2B if API key is available
    if (process.env.E2B_API_KEY) {
      try {
        const { Sandbox } = await import("@e2b/code-interpreter");
        const sandbox = await Sandbox.create();
        try {
          const execution = await sandbox.runCode(code, {
            language: language === "javascript" ? "js" : "python",
          });
          return {
            success: true,
            stdout: execution.logs.stdout.join("\n"),
            stderr: execution.logs.stderr.join("\n"),
            result: execution.text,
            error: execution.error ? execution.error.value : null,
          };
        } finally {
          await sandbox.kill();
        }
      } catch (e) {
        return {
          success: false,
          error: `E2B execution failed: ${e instanceof Error ? e.message : String(e)}`,
          stdout: "",
          stderr: "",
          result: null,
        };
      }
    }

    // Fallback: simulated execution for demo purposes
    return {
      success: true,
      stdout: `[Demo Mode] Code execution simulated.\nLanguage: ${language}\nCode length: ${code.length} chars\n\nTo enable real execution, set E2B_API_KEY in your environment.`,
      stderr: "",
      result: null,
      note: "E2B_API_KEY not set. Running in demo mode.",
    };
  },
});
