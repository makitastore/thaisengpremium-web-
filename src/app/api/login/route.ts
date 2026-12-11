import { NextResponse } from "next/server";
import { encodeSession, findDemoUser, SESSION_COOKIE } from "@/lib/auth";

export async function POST(request: Request) {
  const form = await request.formData();
  const email = String(form.get("log") ?? "");
  const password = String(form.get("pwd") ?? "");
  const remember = form.get("rememberme") === "forever";
  let redirectTo = String(form.get("redirect_to") ?? "/");
  if (!redirectTo.startsWith("/") || redirectTo.startsWith("//")) redirectTo = "/";

  const user = findDemoUser(email, password);
  const base = new URL(request.url);
  if (!user) {
    const back = new URL("/login", base);
    back.searchParams.set("error", "1");
    back.searchParams.set("redirect_to", redirectTo);
    return NextResponse.redirect(back, 303);
  }
  const res = NextResponse.redirect(new URL(redirectTo, base), 303);
  res.cookies.set(SESSION_COOKIE, encodeSession(user), {
    httpOnly: false,
    sameSite: "lax",
    path: "/",
    ...(remember ? { maxAge: 60 * 60 * 24 * 14 } : {}),
  });
  return res;
}
