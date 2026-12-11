"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { FormSuccess } from "@/components/FormSuccess";
import { useStore } from "@/components/StoreProvider";

/** Replaces the forms.app "Payment Confirmation" form. With Business Central: attach the slip to the posted sales invoice. */
export function PaymentForm() {
  const params = useSearchParams();
  const { orders, updateOrder } = useStore();
  const [orderNo, setOrderNo] = useState(params.get("order") ?? "");
  const [done, setDone] = useState<string | null>(null);
  const payable = orders.filter((o) => ["shipped", "awaiting-payment", "pi-issued", "ready-to-ship"].includes(o.status));

  if (done)
    return (
      <FormSuccess title="Thank you, we have received your payment details">
        Our team will check the remittance for order <strong>{done}</strong> and update the payment status.
      </FormSuccess>
    );

  return (
    <form
      className="grid gap-5 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        const slip = fd.get("slip") as File | null;
        const order = orders.find((o) => o.number === orderNo);
        if (order) updateOrder(order.id, { status: "awaiting-payment", paymentSlipFileName: slip?.name || undefined });
        setDone(orderNo);
      }}
    >
      <div className="field sm:col-span-2">
        <label htmlFor="order">
          Order / invoice number <abbr className="required">*</abbr>
        </label>
        <input
          id="order"
          required
          list="payable-orders"
          value={orderNo}
          onChange={(e) => setOrderNo(e.target.value)}
          placeholder="e.g. QT20261211-1234 or invoice no."
        />
        <datalist id="payable-orders">
          {payable.map((o) => (
            <option key={o.id} value={o.number} />
          ))}
        </datalist>
      </div>
      <div className="field">
        <label htmlFor="company">
          Company name <abbr className="required">*</abbr>
        </label>
        <input id="company" name="company" required />
      </div>
      <div className="field">
        <label htmlFor="email">
          Email <abbr className="required">*</abbr>
        </label>
        <input id="email" name="email" type="email" required />
      </div>
      <div className="field">
        <label htmlFor="amount">
          Amount (USD) <abbr className="required">*</abbr>
        </label>
        <input id="amount" name="amount" type="number" step="0.01" min="0" required />
      </div>
      <div className="field">
        <label htmlFor="date">
          Remittance date <abbr className="required">*</abbr>
        </label>
        <input id="date" name="date" type="date" required />
      </div>
      <div className="field sm:col-span-2">
        <label htmlFor="slip">
          Bank slip / remittance advice <abbr className="required">*</abbr>
        </label>
        <input id="slip" name="slip" type="file" required accept=".pdf,.jpg,.jpeg,.png" />
      </div>
      <div className="sm:col-span-2">
        <button className="btn px-8 py-3">Submit</button>
      </div>
    </form>
  );
}
