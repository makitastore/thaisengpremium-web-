"use client";

import Link from "next/link";
import { useStore } from "@/components/StoreProvider";

export default function AccountDashboard() {
  const { user } = useStore();
  return (
    <div className="space-y-4 text-[15px] leading-relaxed">
      <p>
        Hello <strong className="text-ink">{user?.name ?? "there"}</strong> (not {user?.name ?? "you"}?{" "}
        <a href="/api/logout" className="text-brand underline">
          Log out
        </a>
        )
      </p>
      <p>
        From your account dashboard you can view your{" "}
        <Link href="/my-account/orders" className="text-brand underline">
          recent orders
        </Link>
        , manage your{" "}
        <Link href="/my-account/edit-address" className="text-brand underline">
          shipping and billing addresses
        </Link>
        , and{" "}
        <Link href="/my-account/edit-account" className="text-brand underline">
          edit your password and account details
        </Link>
        .
      </p>
      {user && (
        <div className="mt-6 grid gap-4 border border-line p-5 sm:grid-cols-3">
          <div>
            <div className="text-sm text-muted">Company</div>
            <div className="text-ink">{user.company}</div>
          </div>
          <div>
            <div className="text-sm text-muted">Country</div>
            <div className="text-ink">{user.country}</div>
          </div>
          <div>
            <div className="text-sm text-muted">Customer No.</div>
            <div className="text-ink">{user.customerNo}</div>
          </div>
        </div>
      )}
    </div>
  );
}
