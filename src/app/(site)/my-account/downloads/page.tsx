import Link from "next/link";

export default function DownloadsPage() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-l-4 border-brand bg-soft p-4">
      <span>No downloads available yet. Quotations, proforma invoices and shipping documents appear on each order.</span>
      <Link href="/my-account/orders" className="btn">
        View orders
      </Link>
    </div>
  );
}
