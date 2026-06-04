import { ProductCard } from "@/components/ProductCard";
import { getProducts } from "@/lib/wc-rest";

export const revalidate = 60;

export default async function HomePage() {
  let products: Awaited<ReturnType<typeof getProducts>> = [];
  let error: string | null = null;

  try {
    products = await getProducts({ per_page: 24 });
  } catch (e) {
    error = e instanceof Error ? e.message : "Could not load products";
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Shop</h1>
        <p className="mt-2 text-zinc-600">
          Products from your WooCommerce catalog via the REST API.
        </p>
      </div>

      {error ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-amber-900">
          <p className="font-medium">Unable to connect to WooCommerce</p>
          <p className="mt-2 text-sm">{error}</p>
          <p className="mt-2 text-sm">
            Copy <code className="rounded bg-amber-100 px-1">.env.example</code> to{" "}
            <code className="rounded bg-amber-100 px-1">.env.local</code> and set your
            WordPress URL and API keys.
          </p>
        </div>
      ) : products.length === 0 ? (
        <p className="text-zinc-500">No products found. Add products in WooCommerce admin.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
