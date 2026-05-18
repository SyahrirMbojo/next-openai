import { NextRequest, NextResponse } from "next/server";
import { openai } from "../configopenai";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const idthread = body.threadid;
  const message = body.message;
  try {
    const threadMessages = await openai.beta.threads.messages.create(idthread, {
      role: "user",
      content: message,
    });
    return NextResponse.json(threadMessages);
  } catch (error) {
    return NextResponse.error();
  }
}

export async function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  const threadid = params.get("threadid");
  const runid = params.get("runid");
  try {
    // Get the last assistant message from the messages array
    const messages = await openai.beta.threads.messages.list(threadid!);

    // Find the last message for the current run
    const lastMessageForRun = messages.data
      .filter(
        (message) => message.run_id === runid && message.role === "assistant"
      )
      .pop();

    // If an assistant message is found, console.log() it
    if (lastMessageForRun) {
      return NextResponse.json(lastMessageForRun.content[0]);
    } else {
      return NextResponse.json({
        status: 400,
        message: "Message not found",
      });
    }
  } catch (error) {
    return NextResponse.error();
  }
}
