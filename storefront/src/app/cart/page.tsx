import { CartView } from "@/components/CartView";

export default function CartPage() {
  return (
    <div>
      <h1 className="mb-8 text-3xl font-bold">Your cart</h1>
      <CartView />
    </div>
  );
}
