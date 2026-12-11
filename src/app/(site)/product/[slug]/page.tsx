import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { ProductBuyBox } from "@/components/ProductBuyBox";
import { ProductGallery } from "@/components/ProductGallery";
import { ProductGrid } from "@/components/ProductCard";
import { ProductTabs } from "@/components/ProductTabs";
import { commerce, relatedProducts } from "@/lib/commerce";
import { money } from "@/lib/format";

export async function generateStaticParams() {
  return (await commerce.listProducts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = await commerce.getProduct(slug);
  return { title: p?.name ?? "Product" };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await commerce.getProduct(slug);
  if (!product) notFound();
  const [categories, related] = await Promise.all([commerce.listCategories(), relatedProducts(product)]);
  const cats = categories.filter((c) => product.categories.includes(c.slug));
  const mainCat = cats.find((c) => c.slug !== "all" && c.slug !== "new");

  const info: [string, string][] = [];
  if (product.weightKg) info.push(["Weight", `${product.weightKg} kg`]);
  if (product.dimensionsCm) info.push(["Dimensions", `${product.dimensionsCm.join(" × ")} cm`]);
  if (product.hsCodes.length) info.push(["HS code", product.hsCodes.join(", ")]);
  for (const o of product.options) info.push([o.name, o.values.join(", ")]);
  if (product.cbm) info.push(["CBM", product.cbm.toFixed(2)]);

  return (
    <div className="container-site py-10">
      <Breadcrumb
        items={[
          ...(mainCat ? [{ label: mainCat.name, href: `/product-category/${mainCat.slug}` }] : []),
          { label: product.name },
        ]}
      />
      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
        <ProductGallery images={product.images} name={product.name} />
        <div>
          <h1 className="text-[28px] font-normal leading-tight lg:text-[34px]">{product.name}</h1>
          <p className="mt-3 font-heading text-[24px] text-muted">{money(product.cartonPrice)}</p>
          <h2 className="mt-4 text-[18px] font-medium">Item No. {product.sku}</h2>
          <ProductBuyBox product={product} />
          <div className="mt-8 space-y-1 border-t border-line pt-6 text-[14px] text-muted">
            <div>
              <span className="text-ink">SKU:</span> {product.sku}
            </div>
            <div>
              <span className="text-ink">Categories:</span>{" "}
              {cats.map((c, i) => (
                <span key={c.slug}>
                  {i > 0 && ", "}
                  <Link className="hover:text-accent" href={c.slug === "all" ? "/shop" : `/product-category/${c.slug}`}>
                    {c.name}
                  </Link>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16">
        <ProductTabs
          tabs={[
            {
              id: "description",
              label: "Description",
              content: (
                <div
                  className="prose-product max-w-3xl leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
                />
              ),
            },
            {
              id: "packing",
              label: "Packing Information",
              content: (
                <table className="w-full max-w-2xl border-collapse text-[15px]">
                  <tbody>
                    {info.map(([k, v]) => (
                      <tr key={k} className="border-b border-line">
                        <th className="w-40 py-3 pr-4 text-left font-heading font-medium text-ink">{k}</th>
                        <td className="py-3 text-muted">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ),
            },
          ]}
        />
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-8 text-center text-[32px] font-normal">Related products</h2>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
}
