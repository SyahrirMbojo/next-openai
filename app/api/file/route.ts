import { NextRequest, NextResponse } from "next/server";
import { openai } from "../configopenai";

export async function GET() {
  try {
    const list = await openai.files.list();
    return NextResponse.json(list.data);
  } catch (error) {
    return NextResponse.error();
  }
}

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file: any = formData.get("file");
  try {
    const createfile = await openai.files.create({
      file: file,
      purpose: "assistants",
    });
    return NextResponse.json(createfile);
  } catch (error) {
    return NextResponse.error();
  }
}

export async function DELETE(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  const id = params.get("id");
  try {
    const filedel = await openai.files.del(id!);
    return NextResponse.json(filedel);
  } catch (error) {
    return NextResponse.error();
  }
}
