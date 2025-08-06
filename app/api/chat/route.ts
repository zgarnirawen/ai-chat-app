import OpenAI from "openai";
import { NextResponse } from "next/server";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY ?? "",
});

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Invalid messages format. Expected array." },
        { status: 400 }
      );
    }

    // Crée la complétion en streaming (AsyncIterable)
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages,
      stream: true,
    });

    // Convertit AsyncIterable en ReadableStream SSE
    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of response) {
            const json = JSON.stringify(chunk);
            controller.enqueue(new TextEncoder().encode(`data: ${json}\n\n`));
          }
          controller.enqueue(new TextEncoder().encode(`data: [DONE]\n\n`));
          controller.close();
        } catch (error) {
          controller.error(error);
        }
      },
    });

    return new NextResponse(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        "Connection": "keep-alive",
      },
    });
  } catch (error) {
    console.error("OpenAI streaming error:", error);
    return NextResponse.json(
      { error: "Failed to get streaming response from OpenAI" },
      { status: 500 }
    );
  }
}
