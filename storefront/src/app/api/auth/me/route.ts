import { NextResponse } from "next/server";
import { getUserFromToken, validateToken } from "@/lib/auth";
import { getAuthToken } from "@/lib/session";

export async function GET() {
  try {
    const token = await getAuthToken();
    if (!token) {
      return NextResponse.json({ user: null });
    }

    const valid = await validateToken(token);
    if (!valid) {
      return NextResponse.json({ user: null });
    }

    const user = await getUserFromToken(token);
    return NextResponse.json({ user });
  } catch {
    return NextResponse.json({ user: null });
  }
}
