"use client";

import { useStore } from "@/components/StoreProvider";

export default function AddressesPage() {
  const { orders, user } = useStore();
  const last = orders[0];
  const blocks = [
    { title: "Billing address", a: last?.billing },
    { title: "Shipping address", a: last?.shipping ?? last?.billing },
  ];
  return (
    <div>
      <p className="mb-6 text-[15px]">The following addresses will be used on the checkout page by default.</p>
      <div className="grid gap-8 sm:grid-cols-2">
        {blocks.map(({ title, a }) => (
          <div key={title} className="border border-line p-5">
            <h2 className="mb-3 text-xl font-normal">{title}</h2>
            {a ? (
              <address className="not-italic leading-relaxed text-muted">
                {a.firstName} {a.lastName}
                <br />
                {a.company}
                <br />
                {a.address1}
                <br />
                {[a.city, a.postcode].filter(Boolean).join(" ")}
                <br />
                {a.country}
              </address>
            ) : (
              <p className="text-muted">
                You have not set up this type of address yet.
                {user ? ` (${user.company})` : ""}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
