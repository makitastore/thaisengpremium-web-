"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { FormSuccess } from "@/components/FormSuccess";
import { useStore } from "@/components/StoreProvider";

/** Replaces the forms.app "PO Confirmation" form. With Business Central: salesQuotes/makeOrder + attach the PO. */
export function ConfirmationForm() {
  const params = useSearchParams();
  const { orders, updateOrder } = useStore();
  const open = orders.filter((o) => o.status === "quotation");
  const [orderNo, setOrderNo] = useState(params.get("order") ?? "");
  const [done, setDone] = useState<string | null>(null);

  if (done)
    return (
      <FormSuccess title="Thank you, your order is confirmed">
        We have received the confirmation for quotation <strong>{done}</strong>. We will issue the Proforma Invoice and send it to your
        e-mail.
      </FormSuccess>
    );

  return (
    <form
      className="grid gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        const file = fd.get("po") as File | null;
        const order = orders.find((o) => o.number === orderNo);
        if (order) updateOrder(order.id, { status: "po-confirmed", poFileName: file?.name || undefined });
        setDone(orderNo);
      }}
    >
      <div className="field">
        <label htmlFor="order">
          Quotation number <abbr className="required">*</abbr>
        </label>
        {open.length > 0 ? (
          <select id="order" required value={orderNo} onChange={(e) => setOrderNo(e.target.value)}>
            <option value="">Select a quotation…</option>
            {open.map((o) => (
              <option key={o.id} value={o.number}>
                {o.number}
              </option>
            ))}
          </select>
        ) : (
          <input id="order" required value={orderNo} onChange={(e) => setOrderNo(e.target.value)} placeholder="e.g. QT20261211-1234" />
        )}
      </div>
      <div className="field">
        <label htmlFor="po">
          Purchase order (PO) <span className="text-muted">(optional)</span>
        </label>
        <input id="po" name="po" type="file" accept=".pdf,.jpg,.jpeg,.png,.xlsx,.xls,.doc,.docx" />
        <p className="mt-1 text-xs text-muted">The PO has to contain the same details as the quotation.</p>
      </div>
      <fieldset className="grid gap-4 border border-line p-5 sm:grid-cols-2">
        <legend className="px-2 font-heading text-ink">
          Logistics contact <span className="text-muted">(optional)</span>
        </legend>
        <p className="text-sm text-muted sm:col-span-2">Required documents can be sent directly to the logistics contact person.</p>
        <div className="field">
          <label htmlFor="log_name">Name</label>
          <input id="log_name" name="log_name" />
        </div>
        <div className="field">
          <label htmlFor="log_email">Email</label>
          <input id="log_email" name="log_email" type="email" />
        </div>
      </fieldset>
      <fieldset className="grid gap-4 border border-line p-5 sm:grid-cols-2">
        <legend className="px-2 font-heading text-ink">
          Accounting contact <span className="text-muted">(optional)</span>
        </legend>
        <p className="text-sm text-muted sm:col-span-2">Remittance deadlines will be notified directly to the accounting contact person.</p>
        <div className="field">
          <label htmlFor="acc_name">Name</label>
          <input id="acc_name" name="acc_name" />
        </div>
        <div className="field">
          <label htmlFor="acc_email">Email</label>
          <input id="acc_email" name="acc_email" type="email" />
        </div>
      </fieldset>
      <div className="field">
        <label htmlFor="remarks">
          Remarks <span className="text-muted">(optional)</span>
        </label>
        <textarea id="remarks" name="remarks" rows={3} />
      </div>
      <div>
        <button className="btn px-8 py-3">Confirm order</button>
      </div>
    </form>
  );
}
