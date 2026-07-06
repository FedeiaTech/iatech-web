import { streamText, convertToModelMessages } from "ai";
import { createAnthropic } from "@ai-sdk/anthropic";
import { z } from "zod";
import { NextRequest } from "next/server";
import { SENTINEL_SYSTEM_PROMPT } from "@/lib/sentinel/system-prompt";
import { sentinelTools } from "@/lib/sentinel/tools";

export const runtime = "nodejs";
export const maxDuration = 30;

const bodySchema = z.object({
  messages: z.array(z.any()).max(20),
  id: z.string().optional(),
  trigger: z.enum(["submit-message", "regenerate-message"]).optional(),
  messageId: z.string().optional(),
});

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  if (process.env.DEMO_MODE === "true") {
    return new Response(
      JSON.stringify({
        role: "assistant",
        content:
          "**Modo demo activo.** Configura `ANTHROPIC_API_KEY` para activar Iatech Sentinel en producción.",
      }),
      { headers: { "Content-Type": "application/json" } }
    );
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return new Response(
      JSON.stringify({
        error: "maintenance",
        message: "Sentinel está en mantenimiento. Escríbenos directamente.",
      }),
      { status: 503, headers: { "Content-Type": "application/json" } }
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = bodySchema.safeParse(body);

  if (!parsed.success) {
    return new Response(
      JSON.stringify({ error: "invalid_request" }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  const anthropic = createAnthropic({ apiKey });

  try {
    // convertToModelMessages handles UIMessage[] → ModelMessage[] conversion
    const modelMessages = await convertToModelMessages(parsed.data.messages);

    const result = streamText({
      model: anthropic("claude-sonnet-4-6"),
      system: SENTINEL_SYSTEM_PROMPT,
      messages: modelMessages,
      tools: sentinelTools,
      maxOutputTokens: 1024,
      temperature: 0.3,
    });

    return result.toUIMessageStreamResponse({
      headers: {
        "Access-Control-Allow-Origin": origin ?? siteUrl,
        "Access-Control-Allow-Methods": "POST",
      },
    });
  } catch {
    return new Response(
      JSON.stringify({
        error: "maintenance",
        message: "Sentinel está en mantenimiento. Escríbenos directamente.",
      }),
      { status: 503, headers: { "Content-Type": "application/json" } }
    );
  }
}

export async function OPTIONS(request: NextRequest) {
  const origin = request.headers.get("origin");
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return new Response(null, {
    headers: {
      "Access-Control-Allow-Origin": origin ?? siteUrl,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}
