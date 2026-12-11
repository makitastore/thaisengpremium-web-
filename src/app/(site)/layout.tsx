import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { StoreProvider } from "@/components/StoreProvider";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <StoreProvider>
      <a href="#content" className="sr-only focus:not-sr-only">
        Skip to content
      </a>
      <Header />
      <main id="content">{children}</main>
      <Footer />
    </StoreProvider>
  );
}
