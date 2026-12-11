"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { computeTotals } from "@/lib/format";
import type { CartLine, Order, OrderStatus, Totals } from "@/lib/types";
import type { SessionUser } from "@/lib/auth";

/**
 * Client-side store for the prototype: cart, quotations/orders and the signed-in user.
 * Persisted in localStorage. With Business Central, quotations and orders come
 * from the API instead (salesQuotes / salesOrders / salesInvoices).
 */
type Store = {
  ready: boolean;
  user: SessionUser | null;
  cart: CartLine[];
  totals: Totals;
  orders: Order[];
  addToCart: (line: Omit<CartLine, "key">) => void;
  setQty: (key: string, qty: number) => void;
  removeLine: (key: string) => void;
  clearCart: () => void;
  addOrder: (order: Order) => void;
  updateOrder: (id: string, patch: Partial<Order>) => void;
  setOrderStatus: (id: string, status: OrderStatus) => void;
  miniCartOpen: boolean;
  setMiniCartOpen: (open: boolean) => void;
};

const Ctx = createContext<Store | null>(null);
const CART_KEY = "tsp_cart";
const ORDERS_KEY = "tsp_orders";

function readCookieUser(): SessionUser | null {
  const m = document.cookie.match(/(?:^|; )tsp_session=([^;]+)/);
  if (!m) return null;
  try {
    const b64 = m[1].replace(/-/g, "+").replace(/_/g, "/");
    const json = decodeURIComponent(
      atob(b64)
        .split("")
        .map((c) => "%" + c.charCodeAt(0).toString(16).padStart(2, "0"))
        .join(""),
    );
    return JSON.parse(json);
  } catch {
    return null;
  }
}

function load<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
}

function save(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable */
  }
}

export function lineKey(productId: number, options: Record<string, string>) {
  return [productId, ...Object.entries(options).map(([k, v]) => `${k}=${v}`)].join("|");
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<SessionUser | null>(null);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [miniCartOpen, setMiniCartOpen] = useState(false);

  useEffect(() => {
    // Hydrate from browser storage after mount (not available during SSR).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUser(readCookieUser());
    setCart(load(CART_KEY, []));
    setOrders(load(ORDERS_KEY, []));
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) save(CART_KEY, cart);
  }, [cart, ready]);
  useEffect(() => {
    if (ready) save(ORDERS_KEY, orders);
  }, [orders, ready]);

  const addToCart = useCallback((line: Omit<CartLine, "key">) => {
    const key = lineKey(line.productId, line.options);
    setCart((c) => {
      const existing = c.find((l) => l.key === key);
      if (existing) return c.map((l) => (l.key === key ? { ...l, qty: l.qty + line.qty } : l));
      return [...c, { ...line, key }];
    });
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setCart((c) =>
      qty <= 0 ? c.filter((l) => l.key !== key) : c.map((l) => (l.key === key ? { ...l, qty } : l)),
    );
  }, []);

  const value = useMemo<Store>(
    () => ({
      ready,
      user,
      cart,
      totals: computeTotals(cart),
      orders,
      addToCart,
      setQty,
      removeLine: (key) => setCart((c) => c.filter((l) => l.key !== key)),
      clearCart: () => setCart([]),
      addOrder: (o) => setOrders((os) => [o, ...os]),
      updateOrder: (id, patch) =>
        setOrders((os) => os.map((o) => (o.id === id ? { ...o, ...patch } : o))),
      setOrderStatus: (id, status) =>
        setOrders((os) => os.map((o) => (o.id === id ? { ...o, status } : o))),
      miniCartOpen,
      setMiniCartOpen,
    }),
    [ready, user, cart, orders, addToCart, setQty, miniCartOpen],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStore must be used inside StoreProvider");
  return v;
}

export const statusLabels: Record<OrderStatus, string> = {
  quotation: "Quotation issued",
  "po-confirmed": "P.O. confirmed",
  "pi-issued": "Proforma invoice issued",
  "ready-to-ship": "Ready to ship",
  shipped: "Shipped",
  "awaiting-payment": "Awaiting payment",
  paid: "Payment confirmed",
};
