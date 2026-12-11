"use client";

import { countries } from "@/lib/countries";
import type { Address } from "@/lib/types";

type Props = {
  prefix: "billing" | "shipping";
  value: Address;
  onChange: (a: Address) => void;
  withContact?: boolean;
};

const Req = () => (
  <abbr className="required" title="required">
    *
  </abbr>
);

export function AddressFields({ prefix, value, onChange, withContact }: Props) {
  const set = (k: keyof Address) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    onChange({ ...value, [k]: e.target.value });
  const id = (k: string) => `${prefix}_${k}`;
  return (
    <div className="grid grid-cols-2 gap-x-5 gap-y-4">
      <div className="field">
        <label htmlFor={id("first_name")}>
          First name <Req />
        </label>
        <input id={id("first_name")} required value={value.firstName} onChange={set("firstName")} autoComplete="given-name" />
      </div>
      <div className="field">
        <label htmlFor={id("last_name")}>
          Last name <Req />
        </label>
        <input id={id("last_name")} required value={value.lastName} onChange={set("lastName")} autoComplete="family-name" />
      </div>
      <div className="field col-span-2">
        <label htmlFor={id("company")}>
          Company name <Req />
        </label>
        <input id={id("company")} required value={value.company} onChange={set("company")} autoComplete="organization" />
      </div>
      <div className="field col-span-2">
        <label htmlFor={id("country")}>
          Country / Region <Req />
        </label>
        <select id={id("country")} required value={value.country} onChange={set("country")}>
          <option value="">Select a country / region…</option>
          {countries.map((c) => (
            <option key={c.code} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>
      </div>
      <div className="field col-span-2">
        <label htmlFor={id("address_1")}>
          Street address <Req />
        </label>
        <input id={id("address_1")} required placeholder="House number and street name" value={value.address1} onChange={set("address1")} />
        <input
          className="mt-3"
          aria-label="Apartment, suite, unit, etc. (optional)"
          placeholder="Apartment, suite, unit, etc. (optional)"
          value={value.address2 ?? ""}
          onChange={set("address2")}
        />
      </div>
      <div className="field">
        <label htmlFor={id("city")}>
          Town / City {prefix === "billing" ? <Req /> : <span className="text-muted">(optional)</span>}
        </label>
        <input id={id("city")} required={prefix === "billing"} value={value.city} onChange={set("city")} />
      </div>
      <div className="field">
        <label htmlFor={id("state")}>
          State / County <span className="text-muted">(optional)</span>
        </label>
        <input id={id("state")} value={value.state ?? ""} onChange={set("state")} />
      </div>
      <div className="field col-span-2">
        <label htmlFor={id("postcode")}>
          Postcode / ZIP <Req />
        </label>
        <input id={id("postcode")} required value={value.postcode} onChange={set("postcode")} autoComplete="postal-code" />
      </div>
      {withContact && (
        <>
          <div className="field">
            <label htmlFor={id("phone")}>
              Phone <Req />
            </label>
            <input id={id("phone")} type="tel" required value={value.phone ?? ""} onChange={set("phone")} autoComplete="tel" />
          </div>
          <div className="field">
            <label htmlFor={id("email")}>
              Email address <Req />
            </label>
            <input id={id("email")} type="email" required value={value.email ?? ""} onChange={set("email")} autoComplete="email" />
          </div>
        </>
      )}
    </div>
  );
}

export const emptyAddress: Address = {
  firstName: "",
  lastName: "",
  company: "",
  country: "",
  address1: "",
  address2: "",
  city: "",
  state: "",
  postcode: "",
  phone: "",
  email: "",
};
