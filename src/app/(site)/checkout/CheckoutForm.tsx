"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AddressFields, emptyAddress } from "@/components/AddressFields";
import { useStore } from "@/components/StoreProvider";
import { recipientOptions, situationOptions, terms } from "@/lib/config";
import { money } from "@/lib/format";
import type { Address, Order } from "@/lib/types";

function CheckGroup({
  legend,
  options,
  value,
  onChange,
}: {
  legend: React.ReactNode;
  options: string[];
  value: string[];
  onChange: (v: string[]) => void;
}) {
  return (
    <fieldset className="col-span-2">
      <legend className="mb-2 text-[14px] text-ink">{legend}</legend>
      <div className="flex flex-wrap gap-x-6 gap-y-2">
        {options.map((o) => (
          <label key={o} className="flex items-center gap-2 text-[15px]">
            <input
              type="checkbox"
              checked={value.includes(o)}
              onChange={(e) => onChange(e.target.checked ? [...value, o] : value.filter((x) => x !== o))}
            />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Mock: the real site creates a Sales Quote in Business Central here. */
function newQuoteNumber() {
  const d = new Date();
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  return `QT${ymd}-${Math.floor(1000 + Math.random() * 9000)}`;
}

export function CheckoutForm() {
  const { ready, user, cart, totals, addOrder, clearCart } = useStore();
  const router = useRouter();
  const [billing, setBilling] = useState<Address>(emptyAddress);
  const [shipDifferent, setShipDifferent] = useState(false);
  const [shipping, setShipping] = useState<Address>(emptyAddress);
  const [recipients, setRecipients] = useState<string[]>([]);
  const [recipientsOther, setRecipientsOther] = useState("");
  const [situations, setSituations] = useState<string[]>([]);
  const [situationsOther, setSituationsOther] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      // Prefill from the signed-in account, as WooCommerce does from saved addresses.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setBilling((b) => ({ ...b, company: b.company || user.company, country: b.country || user.country, email: b.email || user.email }));
    }
  }, [user]);

  if (!ready) return <div className="h-40" />;
  if (cart.length === 0)
    return (
      <div className="py-10 text-center">
        <p className="mb-6 text-lg text-muted">Your cart is currently empty.</p>
        <Link href="/shop" className="btn">
          Return to shop
        </Link>
      </div>
    );

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (recipients.length === 0 || situations.length === 0) {
      setError("Please answer both questions about how the promotional goods will be used.");
      return;
    }
    if (recipients.includes("Other") && !recipientsOther.trim()) {
      setError("Please specify the other person.");
      return;
    }
    setSubmitting(true);
    const id = crypto.randomUUID();
    const order: Order = {
      id,
      number: newQuoteNumber(),
      createdAt: new Date().toISOString(),
      status: "quotation",
      lines: cart,
      totals,
      billing,
      shipping: shipDifferent ? shipping : null,
      recipients,
      recipientsOther,
      situations,
      situationsOther,
      notes,
    };
    addOrder(order);
    clearCart();
    router.push(`/checkout/order-received?id=${id}`);
  };

  return (
    <form onSubmit={submit} className="grid gap-12 lg:grid-cols-[1fr_420px]">
      <div>
        <h2 className="mb-6 text-2xl font-normal">Billing details</h2>
        <AddressFields prefix="billing" value={billing} onChange={setBilling} withContact />

        <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-5 border-t border-line pt-8">
          <CheckGroup
            legend={
              <>
                Please check the person to whom you will give the promotional goods <abbr className="required">*</abbr>
              </>
            }
            options={recipientOptions}
            value={recipients}
            onChange={setRecipients}
          />
          {recipients.includes("Other") && (
            <div className="field col-span-2">
              <label htmlFor="recipients_other">
                Please specify other person <abbr className="required">*</abbr>
              </label>
              <input id="recipients_other" value={recipientsOther} onChange={(e) => setRecipientsOther(e.target.value)} />
            </div>
          )}
          <CheckGroup
            legend={
              <>
                Please check the situations in which you will use the promotional goods <abbr className="required">*</abbr>
              </>
            }
            options={situationOptions}
            value={situations}
            onChange={setSituations}
          />
          {situations.includes("Other") && (
            <div className="field col-span-2">
              <label htmlFor="situations_other">
                Please specify other situations <span className="text-muted">(optional)</span>
              </label>
              <input id="situations_other" value={situationsOther} onChange={(e) => setSituationsOther(e.target.value)} />
            </div>
          )}
        </div>

        <div className="mt-8 border-t border-line pt-8">
          <label className="flex items-center gap-2 font-heading text-xl text-ink">
            <input type="checkbox" checked={shipDifferent} onChange={(e) => setShipDifferent(e.target.checked)} />
            Ship to a different address?
          </label>
          {shipDifferent && (
            <div className="mt-6">
              <AddressFields prefix="shipping" value={shipping} onChange={setShipping} />
            </div>
          )}
          <div className="field mt-6">
            <label htmlFor="order_comments">
              Order notes <span className="text-muted">(optional)</span>
            </label>
            <textarea
              id="order_comments"
              rows={4}
              placeholder="Notes about your order, e.g. special notes for delivery."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
        </div>
      </div>

      <aside className="h-fit border border-line p-6 lg:sticky lg:top-28">
        <h2 className="mb-4 text-2xl font-normal">Your order</h2>
        <table className="w-full text-[15px]">
          <thead className="border-b border-line font-heading text-ink">
            <tr>
              <th className="py-2 text-left">Product</th>
              <th className="py-2 text-right">Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((l) => (
              <tr key={l.key} className="border-b border-line">
                <td className="py-3 pr-3">
                  {l.name} <strong>× {l.qty}</strong>
                  {Object.entries(l.options).map(([k, v]) => (
                    <div key={k} className="text-xs text-muted">
                      {k}: {v}
                    </div>
                  ))}
                </td>
                <td className="py-3 text-right">{money(l.cartonPrice * l.qty)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-b border-line">
              <th className="py-3 text-left font-normal">Subtotal</th>
              <td className="py-3 text-right">{money(totals.subtotal)}</td>
            </tr>
            <tr className="border-b border-line">
              <th className="py-3 text-left font-normal">Shipping</th>
              <td className="py-3 text-right">{terms.incoterm}</td>
            </tr>
            {totals.handlingFee > 0 && (
              <tr className="border-b border-line">
                <th className="py-3 text-left font-normal">Handling</th>
                <td className="py-3 text-right">{money(totals.handlingFee)}</td>
              </tr>
            )}
            <tr className="border-b border-line font-heading text-lg text-ink">
              <th className="py-3 text-left font-normal">Total</th>
              <td className="py-3 text-right">{money(totals.total)}</td>
            </tr>
            {totals.weightKg > 0 && (
              <tr className="text-muted">
                <th className="pt-3 text-left font-normal">Total Weight</th>
                <td className="pt-3 text-right">{totals.weightKg.toFixed(1)} kg</td>
              </tr>
            )}
            <tr className="text-muted">
              <th className="py-1 text-left font-normal">CBM</th>
              <td className="py-1 text-right">{totals.cbm.toFixed(2)}</td>
            </tr>
          </tfoot>
        </table>

        <div className="mt-6 rounded bg-soft p-4 text-[14px]">
          <label className="flex items-center gap-2 font-medium text-ink">
            <input type="radio" checked readOnly /> Request Quotation – {terms.incoterm}
          </label>
          <p className="mt-2 text-muted">
            A quotation will be issued and emailed to you. The quotation is valid for {terms.quotationValidityDays} days. Payment by T.T.
            remittance within {terms.paymentDays} days after the B/L date.
          </p>
        </div>
        <p className="mt-4 text-xs text-muted">
          Your personal data will be used to process your order, support your experience throughout this website, and for other purposes
          described in our privacy policy.
        </p>
        {error && <p className="mt-4 border-l-4 border-accent bg-[#fbebeb] p-3 text-sm text-accent-dark">{error}</p>}
        <button type="submit" className="btn mt-5 w-full py-3 text-[16px]" disabled={submitting}>
          Issue Quotation
        </button>
      </aside>
    </form>
  );
}
