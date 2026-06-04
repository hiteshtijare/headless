import Link from "next/link";

interface SuccessPageProps {
  searchParams: Promise<{ order?: string }>;
}

export default async function CheckoutSuccessPage({ searchParams }: SuccessPageProps) {
  const { order } = await searchParams;

  return (
    <div className="mx-auto max-w-lg rounded-xl border border-green-200 bg-green-50 p-8 text-center">
      <h1 className="text-2xl font-bold text-green-900">Thank you!</h1>
      <p className="mt-2 text-green-800">
        Your order has been placed
        {order ? ` (#${order})` : ""}.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Link
          href="/account/orders"
          className="rounded-lg bg-brand-600 px-6 py-2 text-sm font-semibold text-white hover:bg-brand-700"
        >
          View orders
        </Link>
        <Link
          href="/"
          className="rounded-lg border border-zinc-300 bg-white px-6 py-2 text-sm font-medium hover:bg-zinc-50"
        >
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
