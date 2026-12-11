import Image from "next/image";
import { terms } from "@/lib/config";
import { formatDate } from "@/lib/format";
import type { Order } from "@/lib/types";

const usd = (n: number) => `USD ${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/** Quotation layout following the PG_QUOTATION template agreed in 2023. */
export function QuotationDocument({ order }: { order: Order }) {
  const ship = order.shipping ?? order.billing;
  const expiry = new Date(order.createdAt);
  expiry.setDate(expiry.getDate() + terms.quotationValidityDays);
  const party = (a: typeof ship) => (
    <div className="space-y-0.5">
      <div>
        <span className="inline-block w-36 font-medium">CONTACT PERSON :</span> {a.firstName} {a.lastName}
      </div>
      <div>
        <span className="inline-block w-36 font-medium">COMPANY NAME</span> {a.company}
      </div>
      <div>
        <span className="inline-block w-36 align-top font-medium">ADDRESS</span>
        <span className="inline-block max-w-[calc(100%-9rem)]">
          {[a.address1, a.address2, a.city, a.state, a.postcode, a.country].filter(Boolean).join(", ")}
        </span>
      </div>
      <div>
        <span className="inline-block w-36 font-medium">TEL</span> {a.phone || order.billing.phone}
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-[900px] bg-white p-8 text-[12px] leading-snug text-black shadow-sm print:p-0 print:shadow-none">
      <div className="flex items-start justify-between gap-6">
        <div className="flex gap-4">
          <Image src="/images/logo.png" alt="" width={56} height={56} />
          <div>
            <div className="text-[13px] font-bold">THAI SENG INTERNATIONAL (THAILAND) CO., LTD.</div>
            <div>178, 178/1-2, BANGPLEE INDUSTRIAL ESTATE, MOO.17,</div>
            <div>TAMBOL BANGSAO THONG, AMPHUR BANGSAO THONG,</div>
            <div>SAMUTPRAKARN 10570 THAILAND Tel: +66-2-136-2701</div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-[22px] font-bold tracking-wide">QUOTATION</div>
          <table className="ml-auto mt-2">
            <tbody>
              <tr>
                <td className="pr-3 font-medium">DATE</td>
                <td>{formatDate(order.createdAt)}</td>
              </tr>
              <tr>
                <td className="pr-3 font-medium">QUOTATION NO</td>
                <td>{order.number}</td>
              </tr>
              <tr>
                <td className="pr-3 font-medium">EXPIRY</td>
                <td>{formatDate(expiry.toISOString())}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-6 border-y border-black py-3">
        <div>
          <div className="mb-1 font-bold">MESSRS:</div>
          {party(order.billing)}
        </div>
        <div>
          <div className="mb-1 font-bold">SHIP TO:</div>
          {party(ship)}
        </div>
      </div>

      <table className="mt-4 w-full border-collapse">
        <thead>
          <tr className="border-y border-black text-left">
            <th className="py-1.5 pr-2">S/N</th>
            <th className="py-1.5 pr-2">ITEM NO.</th>
            <th className="py-1.5 pr-2">DESCRIPTION</th>
            <th className="py-1.5 pr-2 text-right">CARTON QTY</th>
            <th className="py-1.5 pr-2 text-right">UNIT PRICE</th>
            <th className="py-1.5 text-right">AMOUNT</th>
          </tr>
        </thead>
        <tbody>
          {order.lines.map((l, i) => (
            <tr key={l.key} className="border-b border-dotted border-gray-400 align-top">
              <td className="py-1.5 pr-2">{i + 1}</td>
              <td className="py-1.5 pr-2">{l.sku}</td>
              <td className="py-1.5 pr-2">
                {l.name}
                {Object.entries(l.options).map(([k, v]) => (
                  <span key={k}>
                    {" "}
                    ({k}: {v})
                  </span>
                ))}
              </td>
              <td className="py-1.5 pr-2 text-right">{l.qty} CTNS.</td>
              <td className="py-1.5 pr-2 text-right">{usd(l.cartonPrice)}</td>
              <td className="py-1.5 text-right">{usd(l.cartonPrice * l.qty)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-4 grid grid-cols-[1fr_280px] gap-6">
        <table>
          <tbody>
            {[
              ["TERMS", "FOB BANGKOK, THAILAND"],
              ["SHIPPED BY", "SEA"],
              ["LOADING ON BOARD", "BANGKOK, THAILAND"],
              ["DELIVERY", "TWO WEEKS AFTER PI ISSUED"],
              ["PAYMENT", `T.T. REMITTANCE WITHIN ${terms.paymentDays} DAYS AFTER B/L DATE`],
            ].map(([k, v]) => (
              <tr key={k}>
                <td className="w-36 py-0.5 font-medium">{k} :</td>
                <td className="py-0.5">{v}</td>
              </tr>
            ))}
            <tr>
              <td colSpan={2} className="pt-2 text-[11px]">
                * USD{terms.handlingFee} WILL BE CHARGED IF ORDER LESS THAN USD{terms.handlingFeeThreshold.toLocaleString("en-US")}
              </td>
            </tr>
          </tbody>
        </table>
        <table className="w-full">
          <tbody>
            <tr>
              <td className="py-0.5">Sub Total</td>
              <td className="py-0.5 text-right">{usd(order.totals.subtotal)}</td>
            </tr>
            <tr>
              <td className="py-0.5">Less Discount</td>
              <td className="py-0.5 text-right">{usd(0)}</td>
            </tr>
            <tr>
              <td className="py-0.5">Handling Fee</td>
              <td className="py-0.5 text-right">{usd(order.totals.handlingFee)}</td>
            </tr>
            <tr className="border-y border-black font-bold">
              <td className="py-1">Total Amount</td>
              <td className="py-1 text-right">{usd(order.totals.total)}</td>
            </tr>
            <tr>
              <td className="py-0.5">Total CBM</td>
              <td className="py-0.5 text-right">{order.totals.cbm.toFixed(2)} M3</td>
            </tr>
            <tr>
              <td className="py-0.5">Total Weight</td>
              <td className="py-0.5 text-right">{order.totals.weightKg ? `${order.totals.weightKg.toFixed(1)} KG` : "–"}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-10 flex justify-end">
        <div className="w-64 border-t border-black pt-1 text-center">
          <div>EXPORT MANAGER</div>
        </div>
      </div>
      <p className="mt-8 border-t border-gray-300 pt-3 text-center text-[11px]">
        If you have any enquiries concerning this quotation, please feel free to contact Thai Seng International (Thailand) Co., Ltd.
        Tel: +66-2-136-2701 E-mail: premiumgoods@thaiseng.in.th
      </p>
    </div>
  );
}
