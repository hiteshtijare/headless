import { getWcCredentials, getWordPressUrl, hasWcCredentials } from "./config";
import {
  getStoreProductBySlug,
  getStoreProducts,
} from "./store-products";
import type { WooOrder, WooProduct } from "@/types/woocommerce";

const WC_API = "/wp-json/wc/v3";

function authHeader(): string {
  const { key, secret } = getWcCredentials();
  const encoded = Buffer.from(`${key}:${secret}`).toString("base64");
  return `Basic ${encoded}`;
}

async function wcFetch<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const url = `${getWordPressUrl()}${WC_API}${path}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      Authorization: authHeader(),
      "Content-Type": "application/json",
      ...options.headers,
    },
    next: options.method === "GET" ? { revalidate: 60 } : undefined,
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`WooCommerce API error ${res.status}: ${body}`);
  }

  return res.json() as Promise<T>;
}

export async function getProducts(params?: {
  page?: number;
  per_page?: number;
  search?: string;
  category?: string;
}): Promise<WooProduct[]> {
  if (!hasWcCredentials()) {
    return getStoreProducts({
      per_page: params?.per_page ?? 24,
      search: params?.search,
    });
  }

  const query = new URLSearchParams();
  if (params?.page) query.set("page", String(params.page));
  if (params?.per_page) query.set("per_page", String(params.per_page));
  if (params?.search) query.set("search", params.search);
  if (params?.category) query.set("category", params.category);
  query.set("status", "publish");

  const qs = query.toString();
  return wcFetch<WooProduct[]>(`/products${qs ? `?${qs}` : ""}`);
}

export async function getProductBySlug(slug: string): Promise<WooProduct | null> {
  if (!hasWcCredentials()) {
    return getStoreProductBySlug(slug);
  }

  const products = await wcFetch<WooProduct[]>(`/products?slug=${encodeURIComponent(slug)}`);
  return products[0] ?? null;
}

export async function getProductById(id: number): Promise<WooProduct> {
  return wcFetch<WooProduct>(`/products/${id}`);
}

export async function getCustomerOrders(
  customerId: number,
  token: string,
): Promise<WooOrder[]> {
  const url = `${getWordPressUrl()}${WC_API}/orders?customer=${customerId}&orderby=date&order=desc`;
  const res = await fetch(url, {
    headers: {
      Authorization: authHeader(),
      "Content-Type": "application/json",
      // Pass JWT so WordPress can verify customer scope when using user-specific keys
      "X-WC-Store-API-Nonce": token,
    },
    cache: "no-store",
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Failed to fetch orders: ${res.status} ${body}`);
  }

  return res.json() as Promise<WooOrder[]>;
}
