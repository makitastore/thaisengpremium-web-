import Link from "next/link";

export function FormSuccess({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-l-4 border-brand bg-[#e7f1f3] p-6">
      <h2 className="text-xl font-medium">{title}</h2>
      <div className="mt-2 text-[15px] leading-relaxed">{children}</div>
      <Link href="/my-account/orders" className="btn mt-5">
        Go to my orders
      </Link>
    </div>
  );
}
