import { NextResponse } from "next/server";
import { getUserFromToken, validateToken } from "@/lib/auth";
import { getCustomerOrders } from "@/lib/wc-rest";
import { getAuthToken } from "@/lib/session";

export async function GET() {
  try {
    const token = await getAuthToken();
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const valid = await validateToken(token);
    if (!valid) {
      return NextResponse.json({ error: "Session expired" }, { status: 401 });
    }

    const user = await getUserFromToken(token);
    const orders = await getCustomerOrders(user.id, token);

    return NextResponse.json({ orders });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to load orders";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
