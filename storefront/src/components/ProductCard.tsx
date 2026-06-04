import Image from "next/image";
import Link from "next/link";
import type { WooProduct } from "@/types/woocommerce";
import { formatWcPrice } from "@/lib/format";

interface ProductCardProps {
  product: WooProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  const image = product.images[0];
  const price = product.on_sale && product.sale_price
    ? product.sale_price
    : product.price;

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition hover:shadow-md">
      <Link href={`/products/${product.slug}`} className="relative aspect-square overflow-hidden bg-zinc-100">
        {image ? (
          <Image
            src={image.src}
            alt={image.alt || product.name}
            fill
            className="object-cover transition group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 25vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-zinc-400">
            No image
          </div>
        )}
        {product.on_sale && (
          <span className="absolute left-2 top-2 rounded bg-red-500 px-2 py-0.5 text-xs font-medium text-white">
            Sale
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <Link href={`/products/${product.slug}`}>
          <h2 className="font-medium text-zinc-900 line-clamp-2 group-hover:text-brand-700">
            {product.name}
          </h2>
        </Link>
        <p className="mt-auto text-lg font-semibold text-brand-700">
          {formatWcPrice(price)}
          {product.on_sale && product.regular_price && (
            <span className="ml-2 text-sm font-normal text-zinc-400 line-through">
              {formatWcPrice(product.regular_price)}
            </span>
          )}
        </p>
        <Link
          href={`/products/${product.slug}`}
          className="mt-2 inline-flex items-center justify-center rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-700"
        >
          View product
        </Link>
      </div>
    </article>
  );
}
