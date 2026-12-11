"use client";

import Image from "next/image";
import { useState } from "react";
import { AddressFields, emptyAddress } from "@/components/AddressFields";
import { FormSuccess } from "@/components/FormSuccess";
import { sampleCarriers } from "@/lib/config";
import type { Address, ProductOption } from "@/lib/types";

type P = { id: number; name: string; sku: string; image: string | null; options: ProductOption[] };

/** Replaces the forms.app sample order form. With Business Central: a zero-price Sales Order with carrier details. */
export function SampleForm({ products }: { products: P[] }) {
  // productId -> list of selected variant values ("" for products without options)
  const [picked, setPicked] = useState<Record<number, string[]>>({});
  const [address, setAddress] = useState<Address>(emptyAddress);
  const [carrier, setCarrier] = useState("");
  const [account, setAccount] = useState("");
  const [special, setSpecial] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const count = Object.values(picked).reduce((s, v) => s + v.length, 0);

  const toggle = (p: P, value: string) =>
    setPicked((cur) => {
      const list = cur[p.id] ?? [];
      const next = list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
      const copy = { ...cur };
      if (next.length) copy[p.id] = next;
      else delete copy[p.id];
      return copy;
    });

  if (done)
    return (
      <FormSuccess title="Thank you for your sample order">
        We are arranging packing and the carrier. We will contact you again with the documents and estimated arrival date after the
        samples are shipped.
      </FormSuccess>
    );

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (count === 0) {
          setError("Please pick at least one sample.");
          return;
        }
        setDone(true);
      }}
      className="space-y-12"
    >
      <section>
        <h2 className="text-2xl font-normal">1. Pick samples</h2>
        <p className="mt-1 text-sm text-muted">{count} selected</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => {
            const values = p.options[0]?.values ?? [""];
            const sel = picked[p.id] ?? [];
            return (
              <div key={p.id} className={`flex gap-3 border p-3 ${sel.length ? "border-accent" : "border-line"}`}>
                {p.image && <Image src={p.image} alt="" width={72} height={72} className="h-[72px] w-[72px] object-cover" />}
                <div className="min-w-0 text-sm">
                  <div className="font-heading text-ink">{p.name}</div>
                  <div className="text-xs text-muted">{p.sku}</div>
                  <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
                    {values.map((v) => (
                      <label key={v || "one"} className="flex items-center gap-1.5">
                        <input type="checkbox" checked={sel.includes(v)} onChange={() => toggle(p, v)} />
                        {v || "1 pc"}
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="field mt-6">
          <label htmlFor="special">
            Special request <span className="text-muted">(if you need more than 1 pc)</span>
          </label>
          <textarea id="special" rows={2} value={special} onChange={(e) => setSpecial(e.target.value)} />
        </div>
      </section>

      <section>
        <h2 className="mb-6 text-2xl font-normal">2. Shipping information</h2>
        <AddressFields prefix="shipping" value={address} onChange={setAddress} withContact />
      </section>

      <section>
        <h2 className="mb-6 text-2xl font-normal">3. Shipping carrier</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="field">
            <label htmlFor="carrier">
              Carrier <abbr className="required">*</abbr>
            </label>
            <select id="carrier" required value={carrier} onChange={(e) => setCarrier(e.target.value)}>
              <option value="">Select a carrier…</option>
              {sampleCarriers.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="account">
              Carrier account number <abbr className="required">*</abbr>
            </label>
            <input id="account" required value={account} onChange={(e) => setAccount(e.target.value)} />
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-normal">4. Confirm order</h2>
        {error && <p className="mt-4 border-l-4 border-accent bg-[#fbebeb] p-3 text-sm">{error}</p>}
        <button className="btn mt-5 px-8 py-3">Submit sample order</button>
      </section>
    </form>
  );
}
