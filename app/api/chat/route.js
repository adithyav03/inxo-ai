
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_MESSAGES = 20;
const MAX_MESSAGE_LENGTH = 12000;

export async function POST(request) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);

  try {
    const apiKey = process.env.AI_API_KEY;
    const baseUrl = process.env.AI_BASE_URL;
    const model = process.env.AI_MODEL;

    if (!apiKey || !baseUrl || !model) {
      return NextResponse.json(
        { error: "AI provider is not configured." },
        { status: 503 }
      );
    }

    let body;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON request." },
        { status: 400 }
      );
    }

    const { messages } = body || {};

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Please provide a conversation." },
        { status: 400 }
      );
    }

    if (messages.length > MAX_MESSAGES) {
      return NextResponse.json(
        { error: "Too many messages. Start a new chat." },
        { status: 400 }
      );
    }

    const validMessages = [];

    for (const message of messages) {
      if (
        !message ||
        !["user", "assistant"].includes(message.role) ||
        typeof message.content !== "string" ||
        !message.content.trim() ||
        message.content.length > MAX_MESSAGE_LENGTH
      ) {
        return NextResponse.json(
          { error: "Invalid message format." },
          { status: 400 }
        );
      }

      validMessages.push({
        role: message.role,
        content: message.content.trim(),
      });
    }

    if (validMessages[validMessages.length - 1].role !== "user") {
      return NextResponse.json(
        { error: "The latest message must be from the user." },
        { status: 400 }
      );
    }

    const endpoint =
      baseUrl.replace(/\/+$/, "") + "/chat/completions";

    const aiResponse = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: "system",
            content:
              "You are INXO, a helpful, accurate and respectful AI assistant. Give clear, useful answers. If you are unsure, say so.",
          },
          ...validMessages,
        ],
        stream: false,
      }),
      signal: controller.signal,
      cache: "no-store",
    });

    if (!aiResponse.ok) {
      return NextResponse.json(
        { error: "The AI provider could not complete your request." },
        { status: 502 }
      );
    }

    const data = await aiResponse.json();
    const reply = data?.choices?.[0]?.message?.content;

    if (typeof reply !== "string" || !reply.trim()) {
      return NextResponse.json(
        { error: "The AI returned an empty response." },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { reply: reply.trim() },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    const message =
      error?.name === "AbortError"
        ? "The AI request timed out. Please try again."
        : "Something went wrong. Please try again.";

    return NextResponse.json(
      { error: message },
      { status: error?.name === "AbortError" ? 504 : 500 }
    );
  } finally {
    clearTimeout(timeout);
  }
}
