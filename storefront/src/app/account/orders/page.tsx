import { OrderHistory } from "@/components/OrderHistory";

export default function OrdersPage() {
  return (
    <div>
      <h1 className="mb-8 text-3xl font-bold">Order history</h1>
      <OrderHistory />
    </div>
  );
}
