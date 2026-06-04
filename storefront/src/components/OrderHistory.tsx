"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { WooOrder } from "@/types/woocommerce";
import { formatWcPrice, orderStatusLabel } from "@/lib/format";

export function OrderHistory() {
  const [orders, setOrders] = useState<WooOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/orders")
      .then(async (res) => {
        const data = await res.json();
        if (res.status === 401) {
          window.location.href = "/login";
          return;
        }
        if (!res.ok) throw new Error(data.error ?? "Failed to load orders");
        setOrders(data.orders ?? []);
      })
      .catch((err) =>
        setError(err instanceof Error ? err.message : "Failed to load orders"),
      )
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p className="text-zinc-500">Loading orders…</p>;
  }

  if (error) {
    return <p className="text-red-600">{error}</p>;
  }

  if (orders.length === 0) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white p-12 text-center">
        <p className="text-zinc-600">You have no orders yet.</p>
        <Link href="/" className="mt-4 inline-block text-brand-600 hover:underline">
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <ul className="space-y-4">
      {orders.map((order) => (
        <li
          key={order.id}
          className="rounded-xl border border-zinc-200 bg-white p-6"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="font-semibold">Order #{order.number}</h2>
              <p className="text-sm text-zinc-500">
                {new Date(order.date_created).toLocaleDateString(undefined, {
                  dateStyle: "medium",
                })}
              </p>
            </div>
            <div className="text-right">
              <p className="font-semibold text-brand-700">
                {formatWcPrice(order.total)}
              </p>
              <span className="inline-block rounded-full bg-zinc-100 px-3 py-0.5 text-xs font-medium text-zinc-700">
                {orderStatusLabel(order.status)}
              </span>
            </div>
          </div>

          <ul className="mt-4 divide-y divide-zinc-100 border-t border-zinc-100 pt-4 text-sm">
            {order.line_items.map((item) => (
              <li key={item.id} className="flex justify-between py-2">
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span>{formatWcPrice(item.total)}</span>
              </li>
            ))}
          </ul>

          {order.payment_method_title && (
            <p className="mt-2 text-xs text-zinc-500">
              Paid via {order.payment_method_title}
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}
