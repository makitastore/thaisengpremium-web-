"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/my-account", label: "Dashboard" },
  { href: "/my-account/orders", label: "Orders" },
  { href: "/my-account/downloads", label: "Downloads" },
  { href: "/my-account/edit-address", label: "Addresses" },
  { href: "/my-account/edit-account", label: "Account details" },
];

export function AccountNav() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/my-account"
      ? pathname === href
      : pathname.startsWith(href) ||
        (href === "/my-account/orders" && (pathname.includes("view-order") || pathname.includes("quotation")));
  return (
    <nav aria-label="Account" className="border border-line">
      {items.map((i) => (
        <Link
          key={i.href}
          href={i.href}
          className={`block border-b border-line px-5 py-3 font-heading text-[15px] ${
            isActive(i.href) ? "bg-soft text-accent" : "text-ink hover:text-accent"
          }`}
        >
          {i.label}
        </Link>
      ))}
      <a href="/api/logout" className="block px-5 py-3 font-heading text-[15px] text-ink hover:text-accent">
        Log out
      </a>
    </nav>
  );
}
