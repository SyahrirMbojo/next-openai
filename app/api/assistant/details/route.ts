import { NextRequest, NextResponse } from "next/server";
import { openai } from "../../configopenai";

export async function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  const idasisten = params.get("assistant_id");
  try {
    const myAssistant = await openai.beta.assistants.retrieve(idasisten!);
    return NextResponse.json(myAssistant);
  } catch (error) {
    return NextResponse.error();
  }
}
