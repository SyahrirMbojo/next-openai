import { NextRequest, NextResponse } from "next/server";
import { openai } from "../configopenai";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const idthread = body.threadid;
  const idassistant = body.assistantid;
  try {
    const run = await openai.beta.threads.runs.create(idthread, {
      assistant_id: idassistant,
    });
    return NextResponse.json(run);
  } catch (error) {
    return NextResponse.error();
  }
}

export async function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  const idthread = params.get("threadid");
  const idrun = params.get("runid");
  try {
    const runStep = await openai.beta.threads.runs.steps.list(
      idthread!,
      idrun!
    );
    return NextResponse.json(runStep);
  } catch (error) {
    return NextResponse.error();
  }
}
