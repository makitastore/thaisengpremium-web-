import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@/lib/config";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Log In" };

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f0f0f1] text-[13px] text-[#3c434a] md:flex-row">
      <div className="flex flex-1 items-center justify-center px-6 py-12">
        <div className="w-full max-w-[320px]">
          <h1 className="mb-6 flex justify-center">
            <Link href="/login" aria-label={site.name}>
              <Image src="/images/logo.png" alt="Thai Seng Premium" width={90} height={84} priority />
            </Link>
          </h1>
          <Suspense fallback={<div className="h-[260px] border border-[#c3c4c7] bg-white" />}>
            <LoginForm />
          </Suspense>
          <p className="mt-6 px-6">
            If you are having trouble logging in, please contact us at{" "}
            <a className="text-[#50575e] underline" href={`mailto:${site.supportEmail}`}>
              {site.supportEmail}
            </a>
          </p>
          <p className="mt-4 px-6">
            <Link className="text-[#50575e] hover:text-brand" href="/">
              ← Go to {site.name}
            </Link>
          </p>
        </div>
      </div>
      <div
        className="hidden min-h-[40vh] flex-1 bg-cover bg-center md:block"
        style={{ backgroundImage: "url(/images/login-bg.webp)" }}
        role="img"
        aria-label="Thai Seng Premium Makita tote bag"
      />
    </div>
  );
}
