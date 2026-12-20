import { Link } from "react-router-dom";
import usePageTitle from "../hooks/usePageTitle";

export default function NotFoundPage() {
  usePageTitle("Page not found");

  return (
    <div className="rounded-xl bg-surface px-6 py-16 text-center">
      <h1 className="text-3xl font-bold text-foreground">Page not found</h1>
      <p className="mt-3 text-gray-400">
        The page you are looking for does not exist.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center rounded-lg bg-primary px-4 py-2 font-semibold text-white hover:opacity-90"
      >
        Go to Dashboard
      </Link>
    </div>
  );
}
