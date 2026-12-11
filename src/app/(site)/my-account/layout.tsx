import { PageTitle } from "@/components/Breadcrumb";
import { AccountNav } from "./AccountNav";

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="no-print">
        <PageTitle title="My account" crumbs={[{ label: "My account" }]} />
      </div>
      <div className="container-site grid gap-10 py-10 lg:grid-cols-[220px_1fr]">
        <div className="no-print">
          <AccountNav />
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </>
  );
}
