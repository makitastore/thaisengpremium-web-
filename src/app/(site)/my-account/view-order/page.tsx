import { Suspense } from "react";
import { OrderDetail } from "./OrderDetail";


export default function ViewOrderPage() {
  return (
    <Suspense fallback={<div className="h-40" />}>
      <OrderDetail />
    </Suspense>
  );
}
