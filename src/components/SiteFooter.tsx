import { Link } from "@tanstack/react-router";
import { Compass, Instagram, Youtube, Twitter, Mail, MessageCircle } from "lucide-react";
import { CONTACT, waLink } from "@/lib/contact";

export function SiteFooter() {
  return (
    <footer className="mt-32 border-t border-border/60">
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-2">
            <span className="grid place-items-center size-9 rounded-full bg-gradient-to-br from-gold to-gold/60 text-gold-foreground">
              <Compass className="size-5" />
            </span>
            <span className="font-display text-lg">Hidden Gems <span className="text-gradient-gold">Africa</span></span>
          </div>
          <p className="text-muted-foreground max-w-md">
            Africa's intelligent tourism & safety ecosystem — discover authentic
            experiences safely, affordably, and confidently.
          </p>
          <div className="flex gap-3 pt-2">
            {[Instagram, Youtube, Twitter].map((Icon, i) => (
              <a key={i} href="#" className="grid place-items-center size-10 rounded-full glass hover:bg-white/10 transition-colors">
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-4">Discover</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/explore" className="hover:text-foreground">Explore</Link></li>
            <li><Link to="/safety" className="hover:text-foreground">Safety Center</Link></li>
            <li><Link to="/membership" className="hover:text-foreground">Membership</Link></li>
            <li><Link to="/community" className="hover:text-foreground">Community</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li>
              <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 hover:text-foreground">
                <Mail className="size-4 text-gold" /> {CONTACT.email}
              </a>
            </li>
            <li>
              <a href={waLink("Hi Hidden Gems!")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-foreground">
                <MessageCircle className="size-4 text-emerald" /> WhatsApp {CONTACT.whatsappDisplay}
              </a>
            </li>
            <li><Link to="/about" className="hover:text-foreground">About us</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Hidden Gems Africa — Crafted with care across the continent.
      </div>
    </footer>
  );
}
