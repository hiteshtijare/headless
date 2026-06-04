import { NextRequest, NextResponse } from "next/server";
import { addToCart } from "@/lib/store-api";
import {
  CART_NONCE_COOKIE,
  CART_TOKEN_COOKIE,
  getCartSession,
} from "@/lib/session";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const productId = Number(body.productId);
    const quantity = Number(body.quantity) || 1;

    if (!productId || productId < 1) {
      return NextResponse.json({ error: "Invalid product ID" }, { status: 400 });
    }

    const { cartToken, nonce } = await getCartSession();
    const result = await addToCart(
      productId,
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
    const message = error instanceof Error ? error.message : "Failed to add to cart";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
