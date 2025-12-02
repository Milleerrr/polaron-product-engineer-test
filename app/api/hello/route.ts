import { NextResponse } from "next/server";
import { handleHelloRequest } from "@/server/api/hello";

export async function GET() {
  const data = handleHelloRequest();
  return NextResponse.json(data);
}