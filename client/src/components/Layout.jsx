import { Link, NavLink, Outlet, useMatch } from "react-router-dom";
import { Activity, Clock, Eye, Film, Heart, LayoutDashboard, List, Plus } from "lucide-react";

const links = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/movies", label: "All movies", icon: List, end: true },
  { to: "/watchlist", label: "Watchlist", icon: Clock },
  { to: "/watched", label: "Watched", icon: Eye },
  { to: "/favorites", label: "Favorites", icon: Heart },
  { to: "/statistics", label: "Statistics", icon: Activity },
];

const linkClass = ({ isActive }) =>
  `relative flex min-h-10 items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium whitespace-nowrap transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
    isActive
      ? "bg-primary/15 text-white shadow-[inset_0_0_0_1px_rgb(229_9_20/0.15)]"
      : "text-gray-300 hover:bg-white/5 hover:text-foreground"
  }`;

function NavLinkItem({ to, label, icon: Icon, end }) {
  const match = useMatch({ path: to, end });

  return (
    <NavLink
      to={to}
      end={end}
      aria-current={match ? "page" : undefined}
      className={linkClass}
    >
      {match && (
        <span
          aria-hidden="true"
          className="absolute inset-y-2 left-0 hidden w-1 rounded-r-full bg-primary md:block"
        />
      )}
      <Icon size={18} aria-hidden="true" /> {label}
    </NavLink>
  );
}

function NavLinks() {
  return links.map((link) => <NavLinkItem key={link.to} {...link} />);
}

export default function Layout() {
  return (
    <div className="min-h-screen md:flex">
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-50 min-h-10 -translate-y-24 rounded-xl bg-primary px-4 py-2 text-white shadow-xl focus:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
      >
        Skip to content
      </a>
      <aside className="hidden w-60 shrink-0 flex-col gap-6 border-r border-white/10 bg-background/80 p-4 backdrop-blur md:sticky md:top-0 md:flex md:h-screen">
        <Link
          to="/"
          className="flex min-h-10 items-center gap-3 rounded-xl px-3 text-lg font-bold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span className="grid size-10 place-items-center rounded-xl bg-primary text-white shadow-lg shadow-primary/25">
            <Film size={22} aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block text-sm text-primary">MOVIE</span>
            <span className="block text-base">WATCHLIST</span>
          </span>
        </Link>
        <nav className="flex flex-col gap-1.5" aria-label="Main navigation">
          <NavLinks />
        </nav>
        <p className="mt-auto px-3 text-xs text-gray-500">Personal Cinema Log</p>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 flex min-w-0 items-center justify-between gap-3 border-b border-white/10 bg-background/75 px-4 py-3 backdrop-blur-xl md:justify-end md:px-8">
          <Link
            to="/"
            className="flex min-h-10 min-w-0 items-center gap-2 rounded-xl font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary md:hidden"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary text-white">
              <Film size={19} aria-hidden="true" />
            </span>
            <span className="truncate text-sm">Movie Watchlist</span>
          </Link>
          <Link
            to="/movies/new"
            className="flex min-h-10 shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-red-500 px-3 py-2 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:shadow-primary/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:px-4"
          >
            <Plus size={18} aria-hidden="true" />
            <span className="hidden sm:inline">Add movie</span>
            <span className="sm:hidden">Add</span>
          </Link>
        </header>

        <nav
          className="flex w-full gap-1 overflow-x-auto border-b border-white/10 px-3 py-2 md:hidden"
          aria-label="Mobile navigation"
        >
          <NavLinks />
        </nav>

        <main
          id="main-content"
          tabIndex="-1"
          className="min-w-0 flex-1 p-4 md:p-8"
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}