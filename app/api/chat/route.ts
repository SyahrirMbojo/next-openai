import { NextRequest, NextResponse } from "next/server";
import { openai } from "../configopenai";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const valchat = body.message;
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo-16k",
      messages: [
        {
          role: "system",
          content: "You are a helpful assistant.",
        },
        {
          role: "user",
          content: valchat!,
        },
      ],
      max_tokens: 256,
    });

    return NextResponse.json(completion.choices[0]);
  } catch (error) {
    return NextResponse.error();
  }
}
