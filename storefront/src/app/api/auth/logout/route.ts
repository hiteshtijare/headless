import { NextResponse } from "next/server";
import { AUTH_TOKEN_COOKIE } from "@/lib/session";

export async function POST() {
  const response = NextResponse.json({ success: true });
  response.cookies.delete(AUTH_TOKEN_COOKIE);
  return response;
}
