import type { Metadata } from "next";
import Link from "next/link";
import { PageTitle } from "@/components/Breadcrumb";
import { site } from "@/lib/config";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageTitle title="Get in Touch" crumbs={[{ label: "Contact" }]} />
      <div className="container-site grid gap-12 py-12 lg:grid-cols-2">
        <div className="space-y-10">
          <section>
            <h2 className="text-2xl font-normal">Our Office</h2>
            <ul className="mt-4 space-y-2 leading-relaxed">
              <li>
                <span className="font-medium text-ink">A:</span> {site.addressLines.join(" ")}
              </li>
              <li>
                <span className="font-medium text-ink">Tel:</span> <a href={`tel:${site.tel}`}>{site.tel}</a>
              </li>
              <li>
                <span className="font-medium text-ink">M:</span>{" "}
                <a className="text-brand underline" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </li>
              <li>
                <span className="font-medium text-ink">P:</span> <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
              </li>
            </ul>
          </section>
          <section>
            <h2 className="text-2xl font-normal">Specific Links</h2>
            <ul className="mt-4 space-y-2">
              <li>
                Sample Orders: <Link className="text-brand underline" href="/sample">here</Link>
              </li>
              <li>
                PO Confirmation: <Link className="text-brand underline" href="/confirmation">here</Link>
              </li>
              <li>
                Payment Confirmation: <Link className="text-brand underline" href="/payment-confirmation">here</Link>
              </li>
            </ul>
          </section>
        </div>
        <iframe
          title="Map to Thai Seng International"
          className="h-[420px] w-full border-0"
          loading="lazy"
          src={`https://maps.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=14&output=embed`}
        />
      </div>
    </>
  );
}
