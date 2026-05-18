import { NextResponse } from "next/server";

export async function GET() {
    return NextResponse.json("Rest api with NextJS is ready");
}