import { NextRequest, NextResponse } from "next/server";
import { openai } from "../../configopenai";

export async function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  const idasisten = params.get("assistant_id");
  try {
    const list = await openai.beta.assistants.files.list(idasisten!);
    return NextResponse.json(list.data);
  } catch (error) {
    return NextResponse.error();
  }
}

export async function POST(req: NextRequest) {
  const jsonbody = await req.json();
  const asistenid = jsonbody.assistenid;
  const fileid = jsonbody.fileid;
  try {
    const myAssistantFile = await openai.beta.assistants.files.create(
      asistenid!,
      {
        file_id: fileid,
      }
    );
    return NextResponse.json(myAssistantFile);
  } catch (error) {
    return NextResponse.error();
  }
}

export async function DELETE(req: NextRequest) {
  const jsonbody = await req.json();
  const asistenid = jsonbody.assistenid;
  const fileid = jsonbody.fileid;
  try {
    const deletedAssistantFile = await openai.beta.assistants.files.del(
      asistenid,
      fileid
    );
    return NextResponse.json(deletedAssistantFile);
  } catch (error) {
    return NextResponse.error();
  }
}
