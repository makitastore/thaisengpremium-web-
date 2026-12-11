"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";

export function LoginForm() {
  const params = useSearchParams();
  const [show, setShow] = useState(false);
  const error = params.get("error");
  const loggedOut = params.get("loggedout");
  const redirectTo = params.get("redirect_to") ?? "/";

  return (
    <>
      {error && (
        <div className="mb-4 border-l-4 border-[#d63638] bg-white px-3 py-3 shadow-sm">
          <strong>Error:</strong> The username or password you entered is incorrect.
        </div>
      )}
      {loggedOut && !error && (
        <div className="mb-4 border-l-4 border-[#72aee6] bg-white px-3 py-3 shadow-sm">
          You are now logged out.
        </div>
      )}
      <form
        action="/api/login"
        method="post"
        className="border border-[#c3c4c7] bg-white px-6 pb-6 pt-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
      >
        <label className="mb-1 block text-[14px]" htmlFor="user_login">
          Username or Email Address
        </label>
        <input
          id="user_login"
          name="log"
          type="text"
          autoComplete="username"
          required
          className="mb-4 w-full rounded-[5px] border border-[#ddd] px-2 py-1 text-[20px] leading-[1.33]"
        />
        <label className="mb-1 block text-[14px]" htmlFor="user_pass">
          Password
        </label>
        <div className="relative mb-4">
          <input
            id="user_pass"
            name="pwd"
            type={show ? "text" : "password"}
            autoComplete="current-password"
            required
            className="w-full rounded-[5px] border border-[#ddd] px-2 py-1 pr-10 text-[20px] leading-[1.33]"
          />
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            className="absolute inset-y-0 right-0 px-3 text-[#2271b1]"
            aria-label={show ? "Hide password" : "Show password"}
          >
            {show ? "🙈" : "👁"}
          </button>
        </div>
        <input type="hidden" name="redirect_to" value={redirectTo} />
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2">
            <input name="rememberme" type="checkbox" value="forever" /> Remember Me
          </label>
          <button
            type="submit"
            className="rounded-[2px] border border-[#ed1c24] bg-[#ed1c24] px-3 py-1.5 text-white hover:bg-[#c8161d]"
          >
            Log In
          </button>
        </div>
      </form>
    </>
  );
}
