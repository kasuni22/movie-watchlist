import { Link, NavLink, Outlet } from "react-router-dom";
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
  `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
    isActive ? "bg-primary text-white" : "text-gray-300 hover:bg-surface"
  }`;

function NavLinks() {
  return links.map(({ to, label, icon: Icon, end }) => (
    <NavLink key={to} to={to} end={end} className={linkClass}>
      <Icon size={18} /> {label}
    </NavLink>
  ));
}

export default function Layout() {
  return (
    <div className="min-h-screen md:flex">
      <aside className="hidden w-60 shrink-0 flex-col gap-6 border-r border-surface p-4 md:flex">
        <Link to="/" className="flex items-center gap-2 px-3 text-lg font-bold">
          <Film className="text-primary" /> MOVIE WATCHLIST
        </Link>
        <nav className="flex flex-col gap-1">
          <NavLinks />
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between gap-4 border-b border-surface px-4 py-3 md:justify-end md:px-8">
          <Link to="/" className="flex items-center gap-2 font-bold md:hidden">
            <Film className="text-primary" size={20} /> Movie Watchlist
          </Link>
          <Link
            to="/movies/new"
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
          >
            <Plus size={18} /> Add movie
          </Link>
        </header>

        <nav className="flex gap-1 overflow-x-auto border-b border-surface px-4 py-2 md:hidden">
          <NavLinks />
        </nav>

        <main className="flex-1 p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}