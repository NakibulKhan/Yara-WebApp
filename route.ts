import { google } from "@ai-sdk/google";
import { streamText } from "ai";
import { NextRequest } from "next/server";

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: NextRequest) {
    const { messages, max_tokens } = await req.json();
    console.log("[API] /api/chat called with messages:", messages, "max_tokens:", max_tokens);
    try {
        const result = streamText({
            model: google("gemini-1.5-flash"),
            messages,
            system: "You are a helpful AI assistant. Be concise and friendly in your responses.",
            maxTokens: typeof max_tokens === "number" ? max_tokens : 50,
        });
        return result.toDataStreamResponse();
    } catch (err) {
        console.error("[API] Error in /api/chat:", err);
        return new Response(JSON.stringify({ error: "Internal server error." }), { status: 500 });
    }
}
