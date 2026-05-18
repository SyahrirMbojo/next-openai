import { NextRequest, NextResponse } from "next/server";
import { openai } from "../configopenai";

export async function GET() {
  try {
    const list = await openai.beta.assistants.list({
      order: "desc",
      limit: 20,
    });
    return NextResponse.json(list.data);
  } catch (error) {
    return NextResponse.error();
  }
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const asistenName = body.name;
  const asistenInstruksi = body.instructions;
  const asistenType = body.type;
  const myArray: string[] = asistenType.split(",");

  let types: any = [];
  if (myArray.length > 0) {
    if (myArray.length > 1) {
      types = [{ type: "code_interpreter" }, { type: "retrieval" }];
    } else {
      types = [{ type: myArray[0] }];
    }
  }

  try {
    const createAssistant = await openai.beta.assistants.create({
      name: asistenName,
      model: "gpt-3.5-turbo-1106",
      instructions: asistenInstruksi,
      tools: types,
    });
    return NextResponse.json(createAssistant);
  } catch (error) {
    return NextResponse.error();
  }
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const asistenId = body.id;
  const asistenName = body.name;
  const asistenInstruksi = body.instructions;
  const asistenType = body.type;
  const myArray: string[] = asistenType.split(",");

  let types: any = [];
  if (myArray.length > 0) {
    if (myArray.length > 1) {
      types = [{ type: "code_interpreter" }, { type: "retrieval" }];
    } else {
      types = [{ type: myArray[0] }];
    }
  }

  try {
    const updateAssistant = await openai.beta.assistants.update(asistenId, {
      name: asistenName,
      model: "gpt-3.5-turbo-1106",
      instructions: asistenInstruksi,
      tools: types,
    });
    return NextResponse.json(updateAssistant);
  } catch (error) {
    return NextResponse.error();
  }
}

export async function DELETE(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  const id = params.get("id");
  try {
    const response = await openai.beta.assistants.del(id!);
    return NextResponse.json(response);
  } catch (error) {
    return NextResponse.error();
  }
}
