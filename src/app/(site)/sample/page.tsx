import type { Metadata } from "next";
import { PageTitle } from "@/components/Breadcrumb";
import { Steps } from "@/components/Steps";
import { commerce } from "@/lib/commerce";
import { SampleForm } from "./SampleForm";

export const metadata: Metadata = { title: "Sample Orders" };

export default async function SamplePage() {
  const products = await commerce.listProducts();
  return (
    <>
      <PageTitle title="Thai Seng Premium Sample Order" crumbs={[{ label: "Sample Orders" }]} />
      <div className="container-site py-12">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="leading-relaxed text-muted">
              The Thai Seng Premium team provides all of our customers with samples of the product free of charge.
            </p>
            <div className="mt-6 border-l-4 border-accent bg-soft p-5 text-[15px] leading-relaxed">
              <strong className="text-ink">Remarks</strong>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>Limit your order to 1 of each item (for products with multiple sizes you can select 1 of each size).</li>
                <li>
                  Shipping charges are the responsibility of the customer. Please enter your carrier account so that we can smoothly arrange
                  shipping and bill you for the shipping cost.
                </li>
              </ul>
            </div>
          </div>
          <Steps
            steps={[
              { title: "Pick samples", body: "Choose the items you would like to receive, 1 piece each." },
              {
                title: "Enter your shipping information",
                body: "Name, email address, phone number and shipping address. Make sure the information is accurate and complete to ensure timely delivery.",
              },
              {
                title: "Select a shipping carrier and enter your account number",
                body: "If you have an account with the carrier you choose, enter your account number so the shipping charges are billed to your account.",
              },
              {
                title: "Confirm order",
                body: "Review your order and submit it. We will process your order and ship the samples to the address you provided.",
              },
            ]}
          />
        </div>
        <div className="mt-16">
          <SampleForm
            products={products.map((p) => ({ id: p.id, name: p.name, sku: p.sku, image: p.images[0]?.src ?? null, options: p.options }))}
          />
        </div>
      </div>
    </>
  );
}
