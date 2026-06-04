"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { CheckoutAddress } from "@/types/woocommerce";

const emptyAddress: CheckoutAddress = {
  first_name: "",
  last_name: "",
  address_1: "",
  address_2: "",
  city: "",
  state: "",
  postcode: "",
  country: "US",
  email: "",
  phone: "",
};

export function CheckoutForm() {
  const router = useRouter();
  const [billing, setBilling] = useState<CheckoutAddress>(emptyAddress);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function updateField(field: keyof CheckoutAddress, value: string) {
    setBilling((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          billing_address: billing,
          payment_method: "cod",
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Checkout failed");
      router.push(`/checkout/success?order=${data.order_id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Checkout failed");
    } finally {
      setLoading(false);
    }
  }

  const fields: { key: keyof CheckoutAddress; label: string; required?: boolean }[] = [
    { key: "first_name", label: "First name", required: true },
    { key: "last_name", label: "Last name", required: true },
    { key: "email", label: "Email", required: true },
    { key: "phone", label: "Phone" },
    { key: "address_1", label: "Address", required: true },
    { key: "address_2", label: "Apartment, suite, etc." },
    { key: "city", label: "City", required: true },
    { key: "state", label: "State", required: true },
    { key: "postcode", label: "ZIP / Postal code", required: true },
    { key: "country", label: "Country (ISO code)", required: true },
  ];

  return (
    <form onSubmit={handleSubmit} className="max-w-xl space-y-4 rounded-xl border border-zinc-200 bg-white p-6">
      <h2 className="text-lg font-semibold">Billing details</h2>
      <p className="text-sm text-zinc-500">
        Payment method: Cash on delivery (configure more methods in WooCommerce).
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map(({ key, label, required }) => (
          <div key={key} className={key === "address_1" || key === "email" ? "sm:col-span-2" : ""}>
            <label htmlFor={key} className="mb-1 block text-sm font-medium text-zinc-700">
              {label}
              {required && <span className="text-red-500"> *</span>}
            </label>
            <input
              id={key}
              type={key === "email" ? "email" : "text"}
              required={required}
              value={billing[key] ?? ""}
              onChange={(e) => updateField(key, e.target.value)}
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
            />
          </div>
        ))}
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-brand-600 py-3 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-50"
      >
        {loading ? "Placing order…" : "Place order"}
      </button>
    </form>
  );
}
