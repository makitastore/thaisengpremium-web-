import Image from "next/image";
import Link from "next/link";
import { CategoryTabs } from "@/components/CategoryTabs";
import { HeroSlider } from "@/components/HeroSlider";
import { ProductCard } from "@/components/ProductCard";
import { commerce, productsInCategory } from "@/lib/commerce";
import { banners, bestSellers, heroSlides, homeTabs } from "@/data/home";

export default async function HomePage() {
  const [all, categories] = await Promise.all([commerce.listProducts(), commerce.listCategories()]);
  const best = bestSellers
    .map((s) => all.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const tabs = await Promise.all(
    homeTabs
      .map((slug) => categories.find((c) => c.slug === slug))
      .filter((c): c is NonNullable<typeof c> => Boolean(c))
      .map(async (category) => ({ category, products: await productsInCategory(category.slug) })),
  );

  return (
    <>
      <HeroSlider slides={heroSlides} />

      {/* Category banners */}
      <section className="mt-6 space-y-6">
        {banners.map((b) => (
          <Link
            key={b.title}
            href={b.href}
            className="group relative block h-[300px] overflow-hidden lg:h-[420px]"
          >
            <Image
              src={b.image}
              alt=""
              fill
              sizes="100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className={`absolute inset-0 ${b.dark ? "bg-gradient-to-r from-black/70 via-black/30 to-transparent" : "bg-gradient-to-r from-white/80 via-white/30 to-transparent"}`} />
            <div className={`container-site relative flex h-full flex-col justify-center ${b.dark ? "text-white" : "text-ink"}`}>
              <p className="font-heading text-[15px] uppercase tracking-[0.1em]">{b.kicker}</p>
              <h2 className={`mt-1 font-heading text-[40px] font-semibold uppercase leading-none lg:text-[64px] ${b.dark ? "text-white" : "text-ink"}`}>
                {b.title}
              </h2>
              <p className="mt-2 text-[13px] uppercase tracking-[0.06em]">{b.sub}</p>
              <span className="mt-10 w-fit border-b border-current text-[13px] uppercase">Shop now</span>
            </div>
          </Link>
        ))}
      </section>

      {/* Best sellers */}
      <section className="container-site mt-20 grid gap-10 lg:grid-cols-4 lg:items-center">
        <div className="text-center lg:text-left">
          <h2 className="font-heading text-[40px] font-normal leading-tight">
            Best Seller
            <br />
            <span className="text-accent">of 2025</span>
          </h2>
          <p className="mt-4 text-muted">Check out our amazing new arrivals and all of Makita gear</p>
          <Link href="/shop" className="btn mt-6">
            Shop Now
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:col-span-3">
          {best.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Our products by category */}
      <section className="container-site mt-24">
        <div className="mb-8 text-center">
          <h2 className="font-heading text-[40px] font-normal">Our Products</h2>
          <p className="mt-2 text-muted">Browse by Category</p>
        </div>
        <CategoryTabs tabs={tabs} />
      </section>
    </>
  );
}
