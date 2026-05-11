import { Link } from "@tanstack/react-router";
import { Compass, LayoutDashboard } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

const nav = [
  { to: "/", label: "Home" },
  { to: "/explore", label: "Explore" },
  { to: "/safety", label: "Safety" },
  { to: "/community", label: "Community" },
  { to: "/membership", label: "Membership" },
] as const;

export function SiteHeader() {
  const { user } = useAuth();
  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-4">
        <div className="glass rounded-full flex items-center justify-between pl-5 pr-2 py-2 shadow-elevated">
          <Link to="/" className="flex items-center gap-2 group">
            <span className="grid place-items-center size-9 rounded-full bg-gradient-to-br from-gold to-gold/60 text-gold-foreground shadow-glow">
              <Compass className="size-5" />
            </span>
            <span className="font-display text-lg tracking-tight hidden sm:inline">
              Hidden Gems <span className="text-gradient-gold">Africa</span>
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-1">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="px-4 py-2 rounded-full text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors"
                activeProps={{ className: "px-4 py-2 rounded-full text-sm text-foreground bg-white/10" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          {user ? (
            <Link to="/dashboard" className="rounded-full px-4 py-2.5 text-sm font-medium glass hover:bg-white/15 transition inline-flex items-center gap-2">
              <LayoutDashboard className="size-4" /> Dashboard
            </Link>
          ) : (
            <Link to="/auth" className="rounded-full px-5 py-2.5 text-sm font-medium bg-gradient-to-r from-gold to-gold/80 text-gold-foreground hover:shadow-glow transition-shadow">
              Sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
