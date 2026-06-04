import { getWordPressUrl } from "./config";
import type { CheckoutPayload, StoreCart } from "@/types/woocommerce";

const STORE_API = "/wp-json/wc/store/v1";

export type StoreFetchOptions = {
  method?: string;
  body?: unknown;
  cartToken?: string | null;
  nonce?: string | null;
};

function buildHeaders(options: StoreFetchOptions): HeadersInit {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (options.cartToken) {
    headers["Cart-Token"] = options.cartToken;
  }
  if (options.nonce) {
    headers["Nonce"] = options.nonce;
  }

  return headers;
}

export type StoreResponse<T> = {
  data: T;
  cartToken: string | null;
  nonce: string | null;
};

export async function storeFetch<T>(
  path: string,
  options: StoreFetchOptions = {},
): Promise<StoreResponse<T>> {
  const url = `${getWordPressUrl()}${STORE_API}${path}`;
  const res = await fetch(url, {
    method: options.method ?? "GET",
    body: options.body ? JSON.stringify(options.body) : undefined,
    headers: buildHeaders(options),
    cache: "no-store",
  });

  const cartToken = res.headers.get("Cart-Token");
  const nonce = res.headers.get("Nonce");

  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(
      typeof err === "object" && err && "message" in err
        ? String((err as { message: string }).message)
        : `Store API error ${res.status}`,
    );
  }

  const data = (await res.json()) as T;
  return { data, cartToken, nonce };
}

export async function getCart(cartToken?: string | null): Promise<StoreResponse<StoreCart>> {
  return storeFetch<StoreCart>("/cart", { cartToken });
}

export async function addToCart(
  productId: number,
  quantity: number,
  cartToken?: string | null,
  nonce?: string | null,
): Promise<StoreResponse<StoreCart>> {
  return storeFetch<StoreCart>("/cart/add-item", {
    method: "POST",
    body: { id: productId, quantity },
    cartToken,
    nonce,
  });
}

export async function updateCartItem(
  key: string,
  quantity: number,
  cartToken?: string | null,
  nonce?: string | null,
): Promise<StoreResponse<StoreCart>> {
  return storeFetch<StoreCart>(`/cart/update-item`, {
    method: "POST",
    body: { key, quantity },
    cartToken,
    nonce,
  });
}

export async function removeCartItem(
  key: string,
  cartToken?: string | null,
  nonce?: string | null,
): Promise<StoreResponse<StoreCart>> {
  return storeFetch<StoreCart>(`/cart/remove-item`, {
    method: "POST",
    body: { key },
    cartToken,
    nonce,
  });
}

export async function processCheckout(
  payload: CheckoutPayload,
  cartToken?: string | null,
  nonce?: string | null,
): Promise<StoreResponse<{ order_id: number; status: string; order_key: string }>> {
  return storeFetch("/checkout", {
    method: "POST",
    body: payload,
    cartToken,
    nonce,
  });
}
