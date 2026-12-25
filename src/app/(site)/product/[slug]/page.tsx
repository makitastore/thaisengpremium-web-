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
  const isApparel = product.categories.includes("clothing");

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
      <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-12">
        <ProductGallery images={product.images} name={product.name} />
        <div>
          <h1 className="text-[28px] font-medium leading-tight lg:text-[32px]">{product.name}</h1>
          <p className="mt-4 text-[32px] font-medium text-muted">{money(product.cartonPrice)}</p>
          <div className="mt-5 space-y-1 text-[17px] text-text">
            {product.material && <p>Material: {product.material}</p>}
            {product.qtyPerCarton && <p>Purchased in quantities of {product.qtyPerCarton} units</p>}
            {product.unitPriceText && <p>Price per unit: {product.unitPriceText}</p>}
          </div>
          <p className="mt-4 text-[15px] text-muted">Item No. {product.sku}</p>
          <ProductBuyBox product={product} showSizeChart={isApparel} />

          <div className="mt-12">
            <ProductTabs
              tabs={[
                {
                  id: "description",
                  label: "Description",
                  content: (
                    <div
                      className="prose-product text-[17px] leading-relaxed text-text"
                      dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
                    />
                  ),
                },
                {
                  id: "packing",
                  label: "Packing Information",
                  content: (
                    <table className="w-full border-collapse text-[16px]">
                      <tbody>
                        {info.map(([k, v]) => (
                          <tr key={k} className="border-b border-line">
                            <th className="w-40 py-3 pr-4 text-left font-medium text-text">{k}</th>
                            <td className="py-3 text-muted">{v}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ),
                },
                {
                  id: "sample",
                  label: "Sample Order",
                  content: (
                    <div className="text-[17px] leading-relaxed text-text">
                      <p>
                        We provide samples of this product free of charge, limited to 1 piece of each item (1 of each size). Shipping
                        charges are the responsibility of the customer.
                      </p>
                      <Link href="/sample" className="btn mt-5">
                        Request a sample
                      </Link>
                    </div>
                  ),
                },
              ]}
            />
            <div className="mt-2 border-t border-line pt-5 text-[16px] text-text">
              <span>Sku:</span> <span className="text-muted">{product.sku}</span>
              <span className="mx-3 text-line">|</span>
              <span>Categories:</span>{" "}
              {cats.map((c, i) => (
                <span key={c.slug}>
                  {i > 0 && ", "}
                  <Link className="text-muted hover:text-accent" href={c.slug === "all" ? "/shop" : `/product-category/${c.slug}`}>
                    {c.name}
                  </Link>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-10 text-center text-[32px] font-normal">Related products</h2>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
}
