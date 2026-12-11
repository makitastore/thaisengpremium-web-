import { NextResponse } from "next/server";
import { SESSION_COOKIE } from "@/lib/auth";

export async function GET(request: Request) {
  const res = NextResponse.redirect(new URL("/login?loggedout=true", request.url), 303);
  res.cookies.delete(SESSION_COOKIE);
  return res;
}
