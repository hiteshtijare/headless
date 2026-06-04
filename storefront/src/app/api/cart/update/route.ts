import { NextRequest, NextResponse } from "next/server";
import { updateCartItem } from "@/lib/store-api";
import {
  CART_NONCE_COOKIE,
  CART_TOKEN_COOKIE,
  getCartSession,
} from "@/lib/session";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const key = String(body.key ?? "");
    const quantity = Number(body.quantity);

    if (!key || quantity < 0) {
      return NextResponse.json({ error: "Invalid cart item" }, { status: 400 });
    }

    const { cartToken, nonce } = await getCartSession();
    const result = await updateCartItem(
      key,
      quantity,
      cartToken ?? null,
      nonce ?? null,
    );

    const response = NextResponse.json(result.data);
    if (result.cartToken) {
      response.cookies.set(CART_TOKEN_COOKIE, result.cartToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
    }
    if (result.nonce) {
      response.cookies.set(CART_NONCE_COOKIE, result.nonce, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24,
      });
    }

    return response;
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update cart";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
