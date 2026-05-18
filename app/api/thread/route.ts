import { NextRequest, NextResponse } from "next/server";
import { openai } from "../configopenai";

export async function POST() {
  try {
    const emptyThread = await openai.beta.threads.create();
    return NextResponse.json(emptyThread);
  } catch (error) {
    return NextResponse.error();
  }
}

export async function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  const threadid = params.get("threadid");
  try {
    const myThread = await openai.beta.threads.retrieve(threadid!);
    return NextResponse.json(myThread);
  } catch (error) {
    return NextResponse.error();
  }
}

export async function DELETE(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  const idthread = params.get("threadid");
  try {
    const response = await openai.beta.threads.del(idthread!);
    return NextResponse.json(response);
  } catch (error) {
    return NextResponse.error();
  }
}
