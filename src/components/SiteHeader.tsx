import { Link } from "@tanstack/react-router";
import { Compass } from "lucide-react";

const nav = [
  { to: "/", label: "Home" },
  { to: "/explore", label: "Explore" },
  { to: "/safety", label: "Safety" },
  { to: "/membership", label: "Membership" },
  { to: "/about", label: "About" },
] as const;

export function SiteHeader() {
  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-4">
        <div className="glass rounded-full flex items-center justify-between pl-5 pr-2 py-2 shadow-elevated">
          <Link to="/" className="flex items-center gap-2 group">
            <span className="grid place-items-center size-9 rounded-full bg-gradient-to-br from-gold to-gold/60 text-gold-foreground shadow-glow">
              <Compass className="size-5" />
            </span>
            <span className="font-display text-lg tracking-tight">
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
          <Link
            to="/membership"
            className="rounded-full px-5 py-2.5 text-sm font-medium bg-gradient-to-r from-gold to-gold/80 text-gold-foreground hover:shadow-glow transition-shadow"
          >
            Join Free
          </Link>
        </div>
      </div>
    </header>
  );
}
