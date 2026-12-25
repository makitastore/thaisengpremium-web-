import Link from "next/link";
import { ChevronIcon } from "./Icons";

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center text-[15px] text-text">
      <Link href="/" className="hover:text-accent">
        Home
      </Link>
      {items.map((i) => (
        <span key={i.label} className="flex items-center">
          <ChevronIcon className="mx-3 h-3.5 w-3.5 text-muted" />
          {i.href ? (
            <Link href={i.href} className="hover:text-accent">
              {i.label}
            </Link>
          ) : (
            <span className="font-medium text-ink">{i.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

/** Breadcrumb on the left, centred page title below, white background — as on the original pages. */
export function PageTitle({
  title,
  crumbs,
  subtitle,
}: {
  title: string;
  crumbs: { label: string; href?: string }[];
  subtitle?: string;
}) {
  return (
    <div className="pt-10">
      <div className="container-site">
        <Breadcrumb items={crumbs} />
        <h1 className="mt-8 text-center text-[30px] font-normal lg:text-[36px]">{title}</h1>
        {subtitle && <p className="mx-auto mt-4 max-w-2xl text-center text-[16px] text-muted">{subtitle}</p>}
      </div>
    </div>
  );
}
