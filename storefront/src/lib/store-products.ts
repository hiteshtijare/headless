import { getWordPressUrl } from "./config";
import type { WooProduct } from "@/types/woocommerce";

const STORE_API = "/wp-json/wc/store/v1";

interface StoreProduct {
  id: number;
  name: string;
  slug: string;
  permalink: string;
  type: string;
  sku: string;
  description: string;
  short_description: string;
  on_sale: boolean;
  is_in_stock: boolean;
  prices: {
    price: string;
    regular_price: string;
    sale_price: string;
    currency_minor_unit: number;
  };
  images: { id: number; src: string; alt: string; name: string }[];
  categories: { id: number; name: string; slug: string }[];
  average_rating: string;
  review_count: number;
}

function minorToDecimal(value: string, minorUnit: number): string {
  const num = parseInt(value, 10);
  if (Number.isNaN(num)) return "0";
  return (num / Math.pow(10, minorUnit)).toFixed(minorUnit);
}

function mapStoreProduct(p: StoreProduct): WooProduct {
  const minor = p.prices.currency_minor_unit ?? 2;
  const regular = minorToDecimal(p.prices.regular_price, minor);
  const sale = minorToDecimal(p.prices.sale_price, minor);
  const price = minorToDecimal(p.prices.price, minor);

  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    permalink: p.permalink,
    type: p.type,
    status: "publish",
    description: p.description,
    short_description: p.short_description,
    sku: p.sku,
    price,
    regular_price: regular,
    sale_price: sale,
    on_sale: p.on_sale,
    stock_status: p.is_in_stock ? "instock" : "outofstock",
    stock_quantity: null,
    images: p.images.map((img) => ({
      id: img.id,
      src: img.src,
      alt: img.alt,
      name: img.name,
    })),
    categories: p.categories,
    average_rating: p.average_rating,
    rating_count: p.review_count,
  };
}

async function storeProductsFetch<T>(path: string): Promise<T> {
  const url = `${getWordPressUrl()}${STORE_API}${path}`;
  const res = await fetch(url, { next: { revalidate: 60 } });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Store API error ${res.status}: ${body}`);
  }
  return res.json() as Promise<T>;
}

export async function getStoreProducts(params?: {
  per_page?: number;
  search?: string;
}): Promise<WooProduct[]> {
  const query = new URLSearchParams();
  if (params?.per_page) query.set("per_page", String(params.per_page));
  if (params?.search) query.set("search", params.search);
  const qs = query.toString();
  const products = await storeProductsFetch<StoreProduct[]>(
    `/products${qs ? `?${qs}` : ""}`,
  );
  return products.map(mapStoreProduct);
}

export async function getStoreProductBySlug(slug: string): Promise<WooProduct | null> {
  const products = await storeProductsFetch<StoreProduct[]>(
    `/products?slug=${encodeURIComponent(slug)}`,
  );
  const product = products[0];
  return product ? mapStoreProduct(product) : null;
}
