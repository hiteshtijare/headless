import { NextResponse } from "next/server";
import { getCart } from "@/lib/store-api";
import {
  CART_NONCE_COOKIE,
  CART_TOKEN_COOKIE,
  getCartSession,
} from "@/lib/session";

function applyCartCookies(
  response: NextResponse,
  cartToken: string | null,
  nonce: string | null,
): NextResponse {
  if (cartToken) {
    response.cookies.set(CART_TOKEN_COOKIE, cartToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
  }
  if (nonce) {
    response.cookies.set(CART_NONCE_COOKIE, nonce, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24,
    });
  }
  return response;
}

export async function GET() {
  try {
    const { cartToken, nonce } = await getCartSession();
    const { data, cartToken: newToken, nonce: newNonce } = await getCart(
      cartToken ?? null,
    );
    const response = NextResponse.json(data);
    return applyCartCookies(response, newToken ?? cartToken ?? null, newNonce ?? nonce ?? null);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to load cart";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
