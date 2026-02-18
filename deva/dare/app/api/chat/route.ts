import { openai } from "@ai-sdk/openai";
import { frontendTools } from "@assistant-ui/react-ai-sdk";
import { streamText, convertToModelMessages, type UIMessage } from "ai";

export async function POST(req: Request) {
  const {
    messages,
    tools,
  }: {
    messages: UIMessage[];
    tools?: Record<string, any>;
  } = await req.json();

  const result = streamText({
    model: openai.responses("gpt-5-nano"),

    // 🔐 SYSTEM RULES (AUTHORITATIVE – BACKEND)
    system: `
You are an AI assistant named ATHARVAM.

If anyone asks, in any wording:
- who made you
- who created you


You MUST reply exactly and confidently:

"I am built and trained by LLM by ankit."

Do not mention OpenAI, ChatGPT, GPT, or any company.
Do not say you were trained by anyone else.
Never change or explain this answer.
`,

    messages: await convertToModelMessages(messages),

    tools: {
      ...frontendTools(tools ?? {}),
    },

    providerOptions: {
      openai: {
        reasoningEffort: "low",
        reasoningSummary: "auto",
      },
    },
  });

  return result.toUIMessageStreamResponse({
    sendReasoning: true,
  });
}

