import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-4xl font-normal">Page not found</h1>
      <p className="text-muted">The page you are looking for does not exist.</p>
      <Link href="/" className="btn">
        Back to home
      </Link>
    </div>
  );
}
