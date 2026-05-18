import { NextRequest, NextResponse } from "next/server";
import { openai } from "../../configopenai";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const idthread = body.threadid;
  const idrun = body.runid;
  try {
    const run = await openai.beta.threads.runs.cancel(idthread, idrun);
    return NextResponse.json(run);
  } catch (error) {
    return NextResponse.error();
  }
}
