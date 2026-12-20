import { ArrowLeft, Clapperboard } from "lucide-react";
import { Link } from "react-router-dom";
import usePageTitle from "../hooks/usePageTitle";

export default function NotFoundPage() {
  usePageTitle("Page not found");

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface/95 px-6 py-16 text-center shadow-2xl shadow-black/20">
      <div className="absolute left-1/2 top-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl" />
      <div className="relative">
        <Clapperboard size={44} className="mx-auto text-primary" aria-hidden="true" />
        <p className="mt-4 text-8xl font-black tracking-tighter text-white/10">404</p>
        <h1 className="mt-2 text-3xl font-bold text-foreground">Scene not found</h1>
        <p className="mt-3 text-gray-400">
          This page is off the script. Let&apos;s get you back to the collection.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex min-h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-red-500 px-5 py-2.5 font-semibold text-white shadow-lg shadow-primary/25 transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <ArrowLeft size={18} aria-hidden="true" /> Go to Dashboard
        </Link>
      </div>
    </div>
  );
}
