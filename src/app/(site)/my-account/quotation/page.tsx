import { Suspense } from "react";
import { QuotationView } from "./QuotationView";


export default function QuotationPage() {
  return (
    <Suspense fallback={<div className="h-40" />}>
      <QuotationView />
    </Suspense>
  );
}
