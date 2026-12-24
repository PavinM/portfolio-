import { ArrowLeft } from 'lucide-react';

export function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white px-4 text-center">
      <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
        404 — Not Found
      </span>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-[#475569]">
        The page you&apos;re looking for doesn&apos;t exist. Head back to Pavin M&apos;s portfolio.
      </p>
      <a
        href="/"
        className="mt-6 inline-flex h-10 items-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Return Home</span>
      </a>
    </main>
  );
}
