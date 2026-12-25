"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CartIcon, CloseIcon, MenuIcon, SearchIcon, UserIcon } from "./Icons";
import { CartDrawer } from "./CartDrawer";
import { useStore } from "./StoreProvider";

export const mainNav = [
  { href: "/my-account", label: "My account" },
  { href: "/shop", label: "Products" },
  { href: "/sample", label: "Sample Orders" },
  { href: "/contact-us", label: "Contact" },
];

function SearchBox({ onDone, autoFocus }: { onDone?: () => void; autoFocus?: boolean }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (autoFocus) ref.current?.focus();
  }, [autoFocus]);
  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        if (!q.trim()) return;
        router.push(`/search?s=${encodeURIComponent(q.trim())}`);
        onDone?.();
      }}
      className="flex items-center rounded-full border border-[#ddd] bg-white pl-4 pr-1"
    >
      <input
        ref={ref}
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search for product ..."
        aria-label="Search for product"
        className="h-9 w-48 bg-transparent text-[14px] outline-none placeholder:text-[#999] lg:w-56"
      />
      <button type="submit" aria-label="Search" className="p-1.5 text-text">
        <SearchIcon className="h-5 w-5" />
      </button>
    </form>
  );
}

export function Header() {
  const { cart, miniCartOpen, setMiniCartOpen } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const pathname = usePathname();
  const count = cart.reduce((s, l) => s + l.qty, 0);

  useEffect(() => {
    // Sticky header shadow after 50px and the red reading-progress line, as on the original site.
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const h = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setProgress(h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen || miniCartOpen ? "hidden" : "";
  }, [menuOpen, miniCartOpen]);

  const cartButton = (
    <button
      className="relative text-text hover:text-accent"
      aria-label={`Shopping cart, ${count} items`}
      onClick={() => setMiniCartOpen(true)}
    >
      <CartIcon className="h-7 w-7" />
      <span className="absolute -right-2 -top-2 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-accent px-1 text-[10px] font-medium text-white">
        {count}
      </span>
    </button>
  );

  return (
    <>
      <header
        className={`no-print sticky top-0 z-40 bg-white transition-shadow ${scrolled ? "shadow-[0_2px_14px_rgba(0,0,0,0.08)]" : ""}`}
      >
        {/* Desktop */}
        <div className="container-site hidden h-[100px] items-center gap-10 lg:flex">
          <Link href="/" aria-label="Thai Seng Premium home" className="shrink-0">
            <Image src="/images/logo.png" alt="Thai Seng Premium" width={75} height={75} priority />
          </Link>
          <nav className="flex flex-1 items-center justify-center gap-11" aria-label="Main">
            {mainNav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`text-[15px] uppercase transition-colors hover:text-accent ${
                  pathname.startsWith(n.href) ? "text-accent" : "text-text"
                }`}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-8">
            {searchOpen ? (
              <SearchBox autoFocus onDone={() => setSearchOpen(false)} />
            ) : (
              <button aria-label="Open search" onClick={() => setSearchOpen(true)} className="text-text hover:text-accent">
                <SearchIcon className="h-6 w-6" />
              </button>
            )}
            <Link href="/my-account" aria-label="My account" className="text-text hover:text-accent">
              <UserIcon className="h-6 w-6" />
            </Link>
            {cartButton}
          </div>
        </div>

        {/* Mobile / tablet */}
        <div className="container-site grid h-[72px] grid-cols-[1fr_auto_1fr] items-center lg:hidden">
          <button className="-ml-1 w-fit p-1 text-text" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
            <MenuIcon className="h-7 w-7" />
          </button>
          <Link href="/" aria-label="Thai Seng Premium home">
            <Image src="/images/logo.png" alt="Thai Seng Premium" width={56} height={56} className="h-[52px] w-auto" priority />
          </Link>
          <div className="flex items-center justify-end gap-5">
            <Link href="/my-account" aria-label="My account" className="text-text">
              <UserIcon className="h-7 w-7" />
            </Link>
            {cartButton}
          </div>
        </div>

        <div className="h-[2px]">
          <div className="h-full bg-accent transition-[width] duration-100" style={{ width: `${progress}%` }} />
        </div>
      </header>

      {menuOpen && (
        <div className="no-print fixed inset-0 z-50 flex flex-col bg-white lg:hidden">
          <div className="flex h-[72px] items-center justify-between px-5">
            <Image src="/images/logo.png" alt="" width={48} height={48} />
            <button aria-label="Close menu" onClick={() => setMenuOpen(false)} className="p-1">
              <CloseIcon className="h-7 w-7" />
            </button>
          </div>
          <div className="px-5">
            <SearchBox onDone={() => setMenuOpen(false)} />
          </div>
          <nav className="flex flex-1 flex-col items-center justify-center gap-7" aria-label="Mobile">
            {mainNav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setMenuOpen(false)}
                className="text-2xl uppercase tracking-[0.06em] text-text hover:text-accent"
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}

      <CartDrawer open={miniCartOpen} onClose={() => setMiniCartOpen(false)} />
    </>
  );
}
