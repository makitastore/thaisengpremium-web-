"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpIcon } from "./Icons";

const footerNav = [
  { href: "/shipping", label: "Shipping Information" },
  { href: "/confirmation", label: "PO Confirmation" },
  { href: "/payment-confirmation", label: "Payment Confirmation" },
  { href: "/contact-us", label: "Contact Us" },
];

export function Footer() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer className="no-print mt-24 bg-white">
      <div className="container-site flex flex-col items-center gap-8 py-12 lg:flex-row lg:justify-between lg:px-[100px]">
        <Link href="/" aria-label="Thai Seng Premium home">
          <Image src="/images/logo.png" alt="Thai Seng Premium" width={75} height={75} />
        </Link>
        <nav className="flex flex-col items-center gap-5 lg:flex-1 lg:flex-row lg:justify-around" aria-label="Footer">
          {footerNav.map((n) => (
            <Link key={n.href} href={n.href} className="text-[15px] uppercase text-text hover:text-accent">
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-[#555] bg-white/80 text-[#555] transition-opacity hover:border-accent hover:text-accent ${
          showTop ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ArrowUpIcon />
      </button>
    </footer>
  );
}
