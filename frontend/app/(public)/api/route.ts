import { NextResponse } from "next/server";
import { env } from "@/lib/env";


export async function GET() {
  return NextResponse.redirect(`${env.NEXT_PUBLIC_BACKEND_API_URL}/docs`);
}
