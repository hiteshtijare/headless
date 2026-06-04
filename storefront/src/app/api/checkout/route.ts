import { NextRequest, NextResponse } from "next/server";
import { processCheckout } from "@/lib/store-api";
import type { CheckoutPayload } from "@/types/woocommerce";
import {
  CART_NONCE_COOKIE,
  CART_TOKEN_COOKIE,
  getCartSession,
} from "@/lib/session";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as CheckoutPayload & {
      payment_method?: string;
    };

    if (!body.billing_address?.email || !body.billing_address?.first_name) {
      return NextResponse.json(
        { error: "Billing address is required" },
        { status: 400 },
      );
    }

    const { cartToken, nonce } = await getCartSession();
    if (!cartToken) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    const payload: CheckoutPayload = {
      billing_address: body.billing_address,
      shipping_address: body.shipping_address ?? body.billing_address,
      payment_method: body.payment_method ?? "cod",
      customer_note: body.customer_note,
    };

    const result = await processCheckout(
      payload,
      cartToken,
      nonce ?? null,
    );

    const response = NextResponse.json(result.data);
    response.cookies.delete(CART_TOKEN_COOKIE);
    response.cookies.delete(CART_NONCE_COOKIE);

    return response;
  } catch (error) {
    const message = error instanceof Error ? error.message : "Checkout failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
