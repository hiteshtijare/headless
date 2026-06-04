import { cookies } from "next/headers";

export const CART_TOKEN_COOKIE = "wc_cart_token";
export const CART_NONCE_COOKIE = "wc_cart_nonce";
export const AUTH_TOKEN_COOKIE = "wc_auth_token";

export async function getCartSession(): Promise<{
  cartToken: string | undefined;
  nonce: string | undefined;
}> {
  const cookieStore = await cookies();
  return {
    cartToken: cookieStore.get(CART_TOKEN_COOKIE)?.value,
    nonce: cookieStore.get(CART_NONCE_COOKIE)?.value,
  };
}

export async function getAuthToken(): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get(AUTH_TOKEN_COOKIE)?.value;
}

export function cartSessionSetters(
  setCookie: (name: string, value: string) => void,
): {
  applyCartHeaders: (cartToken: string | null, nonce: string | null) => void;
} {
  return {
    applyCartHeaders(cartToken, nonce) {
      if (cartToken) {
        setCookie(CART_TOKEN_COOKIE, cartToken);
      }
      if (nonce) {
        setCookie(CART_NONCE_COOKIE, nonce);
      }
    },
  };
}
