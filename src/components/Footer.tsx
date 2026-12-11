import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/config";

const footerNav = [
  { href: "/shipping", label: "Shipping Information" },
  { href: "/confirmation", label: "PO Confirmation" },
  { href: "/payment-confirmation", label: "Payment Confirmation" },
  { href: "/contact-us", label: "Contact Us" },
];

export function Footer() {
  return (
    <footer className="no-print mt-20 border-t border-line bg-white">
      <div className="container-site flex flex-col items-center gap-8 py-12 lg:flex-row lg:justify-between">
        <Link href="/" aria-label="Thai Seng Premium home">
          <Image src="/images/logo.png" alt="Thai Seng Premium" width={70} height={70} />
        </Link>
        <nav className="flex flex-col items-center gap-4 lg:flex-row lg:gap-10" aria-label="Footer">
          {footerNav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="font-heading text-[14px] uppercase tracking-[0.08em] text-ink hover:text-accent"
            >
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-line py-5 text-center text-xs text-muted">
        © {2026} {site.company}. All rights reserved.
      </div>
    </footer>
  );
}
