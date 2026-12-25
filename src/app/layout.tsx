import type { Metadata } from "next";
import "@fontsource/allura/400.css";
import "@fontsource/jost/300.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "@fontsource/jost/600.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import "./globals.css";
import { site } from "@/lib/config";

export const metadata: Metadata = {
  title: { default: `${site.name} – ${site.tagline}`, template: `%s – ${site.name}` },
  description: site.tagline,
  robots: { index: false, follow: false },
  icons: { icon: "/images/logo.png", apple: "/images/logo.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
