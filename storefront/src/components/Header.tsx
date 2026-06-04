"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { AuthUser } from "@/types/woocommerce";

export function Header() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => setUser(d.user ?? null))
      .catch(() => setUser(null));

    fetch("/api/cart")
      .then((r) => r.json())
      .then((d) => {
        if (d.items_count !== undefined) setCartCount(d.items_count);
      })
      .catch(() => setCartCount(0));
  }, []);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    window.location.href = "/";
  }

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" className="text-lg font-semibold tracking-tight text-brand-700">
          Headless Store
        </Link>

        <nav className="flex items-center gap-6 text-sm font-medium text-zinc-600">
          <Link href="/" className="hover:text-zinc-900">
            Shop
          </Link>
          <Link href="/cart" className="relative hover:text-zinc-900">
            Cart
            {cartCount > 0 && (
              <span className="absolute -right-4 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-600 px-1 text-xs text-white">
                {cartCount}
              </span>
            )}
          </Link>
          {user ? (
            <>
              <Link href="/account/orders" className="hover:text-zinc-900">
                Orders
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="hover:text-zinc-900"
              >
                Log out
              </button>
            </>
          ) : (
            <Link href="/login" className="hover:text-zinc-900">
              Log in
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
