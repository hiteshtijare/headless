"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { StoreCart } from "@/types/woocommerce";
import { formatPrice } from "@/lib/format";

export function CartView() {
  const [cart, setCart] = useState<StoreCart | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadCart = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/cart");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to load cart");
      setCart(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load cart");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCart();
  }, [loadCart]);

  async function updateQuantity(key: string, quantity: number) {
    const res = await fetch("/api/cart/update", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key, quantity }),
    });
    const data = await res.json();
    if (res.ok) setCart(data);
    else setError(data.error);
  }

  async function removeItem(key: string) {
    const res = await fetch("/api/cart/remove", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key }),
    });
    const data = await res.json();
    if (res.ok) setCart(data);
    else setError(data.error);
  }

  if (loading) {
    return <p className="text-zinc-500">Loading cart…</p>;
  }

  if (error) {
    return <p className="text-red-600">{error}</p>;
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white p-12 text-center">
        <p className="text-zinc-600">Your cart is empty.</p>
        <Link
          href="/"
          className="mt-4 inline-block text-brand-600 hover:underline"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  const symbol = cart.totals.currency_symbol;

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <ul className="space-y-4 lg:col-span-2">
        {cart.items.map((item) => (
          <li
            key={item.key}
            className="flex gap-4 rounded-xl border border-zinc-200 bg-white p-4"
          >
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-zinc-100">
              {item.images[0] && (
                <Image
                  src={item.images[0].src}
                  alt={item.images[0].alt || item.name}
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              )}
            </div>
            <div className="flex flex-1 flex-col gap-2">
              <h3 className="font-medium">{item.name}</h3>
              <p className="text-brand-700">
                {formatPrice(item.prices.price, symbol)}
              </p>
              <div className="mt-auto flex items-center gap-3">
                <input
                  type="number"
                  min={1}
                  value={item.quantity}
                  onChange={(e) =>
                    updateQuantity(item.key, parseInt(e.target.value, 10) || 1)
                  }
                  className="w-16 rounded border border-zinc-300 px-2 py-1 text-sm"
                />
                <button
                  type="button"
                  onClick={() => removeItem(item.key)}
                  className="text-sm text-red-600 hover:underline"
                >
                  Remove
                </button>
              </div>
            </div>
            <p className="font-medium">
              {formatPrice(item.totals.line_total, symbol)}
            </p>
          </li>
        ))}
      </ul>

      <aside className="h-fit rounded-xl border border-zinc-200 bg-white p-6">
        <h2 className="text-lg font-semibold">Order summary</h2>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-zinc-600">Subtotal</dt>
            <dd>{formatPrice(cart.totals.total_items, symbol)}</dd>
          </div>
          {parseInt(cart.totals.total_shipping, 10) > 0 && (
            <div className="flex justify-between">
              <dt className="text-zinc-600">Shipping</dt>
              <dd>{formatPrice(cart.totals.total_shipping, symbol)}</dd>
            </div>
          )}
          <div className="flex justify-between border-t border-zinc-200 pt-2 text-base font-semibold">
            <dt>Total</dt>
            <dd>{formatPrice(cart.totals.total_price, symbol)}</dd>
          </div>
        </dl>
        <Link
          href="/checkout"
          className="mt-6 block w-full rounded-lg bg-brand-600 py-3 text-center text-sm font-semibold text-white hover:bg-brand-700"
        >
          Proceed to checkout
        </Link>
      </aside>
    </div>
  );
}
