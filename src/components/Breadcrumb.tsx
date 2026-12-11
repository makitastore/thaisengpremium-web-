import Link from "next/link";

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[14px] text-muted">
      <Link href="/" className="hover:text-accent">
        Home
      </Link>
      {items.map((i) => (
        <span key={i.label}>
          <span className="mx-2">/</span>
          {i.href ? (
            <Link href={i.href} className="hover:text-accent">
              {i.label}
            </Link>
          ) : (
            <span className="text-ink">{i.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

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
    <div className="bg-soft py-10 lg:py-14">
      <div className="container-site">
        <Breadcrumb items={crumbs} />
        <h1 className="mt-3 text-3xl font-normal lg:text-[42px]">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-muted">{subtitle}</p>}
      </div>
    </div>
  );
}
