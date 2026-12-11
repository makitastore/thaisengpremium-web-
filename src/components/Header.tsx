"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { money } from "@/lib/format";
import { CartIcon, CloseIcon, MenuIcon, UserIcon } from "./Icons";
import { MiniCart } from "./MiniCart";
import { useStore } from "./StoreProvider";

export const mainNav = [
  { href: "/my-account", label: "My account" },
  { href: "/shop", label: "Products" },
  { href: "/sample", label: "Sample Orders" },
  { href: "/contact-us", label: "Contact" },
];

export function Header() {
  const { cart, totals, miniCartOpen, setMiniCartOpen } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const pathname = usePathname();
  const count = cart.reduce((s, l) => s + l.qty, 0);

  useEffect(() => {
    // Sticky header after 50px and reading progress bar, as on the original site.
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const h = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setProgress(h > 0 ? (window.scrollY / h) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  return (
    <header
      className={`no-print sticky top-0 z-40 bg-white transition-shadow ${scrolled ? "shadow-[0_2px_12px_rgba(0,0,0,0.08)]" : ""}`}
    >
      <div className="container-site grid h-[72px] grid-cols-[1fr_auto_1fr] items-center lg:h-[90px]">
        {/* Left: hamburger (mobile) / main menu (desktop) */}
        <div className="flex items-center">
          <button
            className="-ml-1 p-1 text-ink lg:hidden"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
          >
            <MenuIcon className="h-7 w-7" />
          </button>
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
            {mainNav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`font-heading text-[15px] uppercase tracking-[0.06em] transition-colors hover:text-accent ${
                  pathname.startsWith(n.href) ? "text-accent" : "text-ink"
                }`}
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>

        <Link href="/" aria-label="Thai Seng Premium home" className="justify-self-center">
          <Image src="/images/logo.png" alt="Thai Seng Premium" width={64} height={64} className="h-[46px] w-auto lg:h-[60px]" priority />
        </Link>

        {/* Right: account + cart */}
        <div className="relative flex items-center justify-end gap-4 text-ink lg:gap-6">
          <Link href="/my-account" aria-label="My account" className="hover:text-accent">
            <UserIcon className="h-7 w-7" />
          </Link>
          <button
            className="flex items-center gap-3 hover:text-accent"
            aria-label={`Cart, ${count} items`}
            onClick={() => setMiniCartOpen(!miniCartOpen)}
          >
            <span className="hidden font-heading text-[15px] lg:inline">{money(totals.subtotal)}</span>
            <span className="relative">
              <CartIcon className="h-7 w-7" />
              <span className="absolute -right-2 -top-2 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#d9534f] px-1 text-[10px] font-semibold text-white">
                {count}
              </span>
            </span>
          </button>
          {miniCartOpen && <MiniCart onClose={() => setMiniCartOpen(false)} />}
        </div>
      </div>
      <div className="h-[2px] bg-transparent">
        <div className="h-full bg-accent" style={{ width: `${progress}%` }} />
      </div>

      {/* Mobile overlay menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-white lg:hidden">
          <div className="flex h-[72px] items-center justify-between px-5">
            <Image src="/images/logo.png" alt="" width={46} height={46} />
            <button aria-label="Close menu" onClick={() => setMenuOpen(false)} className="p-1">
              <CloseIcon className="h-7 w-7" />
            </button>
          </div>
          <nav className="flex flex-1 flex-col items-center justify-center gap-7" aria-label="Mobile">
            {mainNav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setMenuOpen(false)}
                className="font-heading text-2xl uppercase tracking-[0.08em] text-ink hover:text-accent"
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
