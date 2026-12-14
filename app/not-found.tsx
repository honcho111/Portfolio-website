import Link from "next/link";

export default function NotFound() {
  return (
    <main className="shell flex min-h-svh flex-col items-start justify-center py-24">
      <p className="eyebrow">404 / Not found</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
        This page took a wrong turn.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
        The page you are looking for does not exist or has moved. Head back to
        the portfolio to see the work.
      </p>
      <Link href="/" className="btn btn-primary mt-8">
        Back to the portfolio
      </Link>
    </main>
  );
}
