"use client";

import { useState } from "react";
import { useStore } from "@/components/StoreProvider";

export default function AccountDetailsPage() {
  const { user } = useStore();
  const [saved, setSaved] = useState(false);
  const [first, ...rest] = (user?.name ?? "").split(" ");
  return (
    <form
      className="grid max-w-2xl grid-cols-2 gap-x-5 gap-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        setSaved(true);
      }}
    >
      {saved && (
        <p className="col-span-2 border-l-4 border-brand bg-[#e7f1f3] p-3 text-sm">
          Prototype: account changes are not saved. Thai Seng manages member accounts.
        </p>
      )}
      <div className="field">
        <label htmlFor="first">First name</label>
        <input id="first" defaultValue={first} />
      </div>
      <div className="field">
        <label htmlFor="last">Last name</label>
        <input id="last" defaultValue={rest.join(" ")} />
      </div>
      <div className="field col-span-2">
        <label htmlFor="email">Email address</label>
        <input id="email" type="email" defaultValue={user?.email} />
      </div>
      <fieldset className="col-span-2 mt-4 grid gap-4 border border-line p-5">
        <legend className="px-2 font-heading text-ink">Password change</legend>
        <div className="field">
          <label htmlFor="pw0">Current password (leave blank to leave unchanged)</label>
          <input id="pw0" type="password" autoComplete="current-password" />
        </div>
        <div className="field">
          <label htmlFor="pw1">New password (leave blank to leave unchanged)</label>
          <input id="pw1" type="password" autoComplete="new-password" />
        </div>
        <div className="field">
          <label htmlFor="pw2">Confirm new password</label>
          <input id="pw2" type="password" autoComplete="new-password" />
        </div>
      </fieldset>
      <div className="col-span-2">
        <button className="btn">Save changes</button>
      </div>
    </form>
  );
}
