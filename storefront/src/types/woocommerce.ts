export interface WooImage {
  id: number;
  src: string;
  alt: string;
  name: string;
}

export interface WooProduct {
  id: number;
  name: string;
  slug: string;
  permalink: string;
  type: string;
  status: string;
  description: string;
  short_description: string;
  sku: string;
  price: string;
  regular_price: string;
  sale_price: string;
  on_sale: boolean;
  stock_status: "instock" | "outofstock" | "onbackorder";
  stock_quantity: number | null;
  images: WooImage[];
  categories: { id: number; name: string; slug: string }[];
  average_rating: string;
  rating_count: number;
}

export interface WooOrderLineItem {
  id: number;
  name: string;
  product_id: number;
  quantity: number;
  total: string;
  image?: { src: string; alt: string };
}

export interface WooOrder {
  id: number;
  number: string;
  status: string;
  currency: string;
  date_created: string;
  total: string;
  payment_method_title: string;
  line_items: WooOrderLineItem[];
  billing: {
    first_name: string;
    last_name: string;
    email: string;
  };
}

export interface StoreCartItem {
  key: string;
  id: number;
  quantity: number;
  name: string;
  prices: {
    price: string;
    regular_price: string;
    sale_price: string;
    currency_code: string;
    currency_symbol: string;
  };
  totals: {
    line_subtotal: string;
    line_total: string;
  };
  images: { src: string; alt: string }[];
}

export interface StoreCart {
  items: StoreCartItem[];
  items_count: number;
  totals: {
    total_items: string;
    total_items_tax: string;
    total_fees: string;
    total_fees_tax: string;
    total_discount: string;
    total_discount_tax: string;
    total_shipping: string;
    total_shipping_tax: string;
    total_price: string;
    total_tax: string;
    currency_code: string;
    currency_symbol: string;
  };
}

export interface CheckoutAddress {
  first_name: string;
  last_name: string;
  address_1: string;
  address_2?: string;
  city: string;
  state: string;
  postcode: string;
  country: string;
  email: string;
  phone?: string;
}

export interface CheckoutPayload {
  billing_address: CheckoutAddress;
  shipping_address?: CheckoutAddress;
  payment_method: string;
  customer_note?: string;
}

export interface AuthUser {
  id: number;
  email: string;
  display_name: string;
  first_name?: string;
  last_name?: string;
}
