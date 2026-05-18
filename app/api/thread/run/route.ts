import { NextRequest, NextResponse } from "next/server";
import { openai } from "../../configopenai";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const idasisten = body.assistantid;
  const chat = body.message;
  try {
    const run = await openai.beta.threads.createAndRun({
      assistant_id: idasisten,
      thread: {
        messages: [{ role: "user", content: chat }],
      },
    });
    return NextResponse.json(run);
  } catch (error) {
    return NextResponse.error();
  }
}
