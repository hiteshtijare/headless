import Image from "next/image";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/AddToCartButton";
import { formatWcPrice } from "@/lib/format";
import { getProductBySlug } from "@/lib/wc-rest";

export const revalidate = 60;

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  let product;

  try {
    product = await getProductBySlug(slug);
  } catch {
    notFound();
  }

  if (!product) {
    notFound();
  }

  const image = product.images[0];
  const price = product.on_sale && product.sale_price
    ? product.sale_price
    : product.price;
  const inStock = product.stock_status === "instock";

  return (
    <article className="grid gap-10 lg:grid-cols-2">
      <div className="relative aspect-square overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100">
        {image ? (
          <Image
            src={image.src}
            alt={image.alt || product.name}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-zinc-400">
            No image
          </div>
        )}
      </div>

      <div className="flex flex-col gap-6">
        <div>
          {product.categories.length > 0 && (
            <p className="text-sm font-medium text-brand-600">
              {product.categories.map((c) => c.name).join(", ")}
            </p>
          )}
          <h1 className="mt-1 text-3xl font-bold">{product.name}</h1>
          {product.sku && (
            <p className="mt-1 text-sm text-zinc-500">SKU: {product.sku}</p>
          )}
        </div>

        <p className="text-3xl font-semibold text-brand-700">
          {formatWcPrice(price)}
          {product.on_sale && product.regular_price && (
            <span className="ml-3 text-lg font-normal text-zinc-400 line-through">
              {formatWcPrice(product.regular_price)}
            </span>
          )}
        </p>

        <p className="text-sm text-zinc-600">
          {inStock ? (
            <span className="text-green-600">In stock</span>
          ) : (
            <span className="text-red-600">Out of stock</span>
          )}
        </p>

        {product.short_description && (
          <div
            className="prose prose-sm max-w-none text-zinc-600"
            dangerouslySetInnerHTML={{ __html: product.short_description }}
          />
        )}

        <AddToCartButton productId={product.id} disabled={!inStock} />

        {product.description && (
          <div className="border-t border-zinc-200 pt-6">
            <h2 className="mb-3 font-semibold">Description</h2>
            <div
              className="prose prose-sm max-w-none text-zinc-600"
              dangerouslySetInnerHTML={{ __html: product.description }}
            />
          </div>
        )}
      </div>
    </article>
  );
}
