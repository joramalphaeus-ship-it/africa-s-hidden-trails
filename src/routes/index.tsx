import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Search, ShieldCheck, Sparkles, MapPin, Compass, Heart, Users, Zap, Star } from "lucide-react";
import heroImg from "@/assets/hero-africa.jpg";
import lagoonImg from "@/assets/gem-lagoon.jpg";
import cultureImg from "@/assets/gem-culture.jpg";
import waterfallImg from "@/assets/gem-waterfall.jpg";
import hikeImg from "@/assets/gem-hike.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hidden Gems Africa — Discover Authentic Travel, Safely" },
      { name: "description", content: "Discover Africa's hidden destinations with verified safety guidance, local guides, and AI-powered trip planning." },
      { property: "og:image", content: "/og.jpg" },
    ],
  }),
  component: HomePage,
});

const gems = [
  { img: lagoonImg, name: "Wasini Secret Lagoon", country: "Kenya", tag: "Coast", price: "from $89" },
  { img: waterfallImg, name: "Sipi Hidden Falls", country: "Uganda", tag: "Nature", price: "from $45" },
  { img: cultureImg, name: "Loita Hills Cultural Walk", country: "Kenya", tag: "Culture", price: "from $120" },
  { img: hikeImg, name: "Mt. Meru Sunrise Trek", country: "Tanzania", tag: "Adventure", price: "from $210" },
];

const features = [
  { icon: Sparkles, title: "Hidden Gems", desc: "Curated, off-the-beaten-path destinations chosen by locals — not algorithms." },
  { icon: ShieldCheck, title: "Real-time Safety", desc: "Verified zones, scam alerts, weather and emergency contacts in one place." },
  { icon: Zap, title: "AI Trip Planner", desc: "Personalized itineraries shaped by your budget, climate and travel style." },
  { icon: Heart, title: "Local Guides", desc: "Hire vetted community guides who turn destinations into stories." },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative -mt-24 min-h-[100svh] flex items-center overflow-hidden">
        <img
          src={heroImg}
          alt="Aerial view of a hidden African landscape with waterfall and acacia tree at golden hour"
          width={1920}
          height={1080}
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-6 pt-32 pb-20 w-full">
          <div className="max-w-3xl animate-fade-up">
            <span className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs uppercase tracking-widest text-gold">
              <Sparkles className="size-3.5" /> Africa's smart tourism ecosystem
            </span>
            <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.05]">
              Discover the Africa<br />
              <span className="text-gradient-gold italic">few ever see.</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl">
              Hidden waterfalls, secret beaches, cultural villages and trusted local
              guides — all in one safe, intelligent platform.
            </p>

            {/* Search */}
            <div className="mt-10 glass rounded-2xl p-2 flex flex-col sm:flex-row gap-2 max-w-2xl shadow-elevated">
              <div className="flex-1 flex items-center gap-3 px-4 py-3">
                <Search className="size-5 text-muted-foreground" />
                <input
                  placeholder="Search destinations, activities, countries…"
                  className="bg-transparent outline-none w-full placeholder:text-muted-foreground"
                />
              </div>
              <Link
                to="/explore"
                className="rounded-xl px-6 py-3 bg-gradient-to-r from-gold to-gold/80 text-gold-foreground font-medium inline-flex items-center justify-center gap-2 hover:shadow-glow transition-shadow"
              >
                Explore <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-8 text-sm text-muted-foreground">
              {[
                ["1,200+", "Hidden gems"],
                ["54", "Countries"],
                ["4.9★", "Traveler rating"],
              ].map(([n, l]) => (
                <div key={l}>
                  <div className="text-2xl font-display text-foreground">{n}</div>
                  <div>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-widest text-gold mb-3">Why Hidden Gems</p>
          <h2 className="text-4xl sm:text-5xl font-semibold">Travel deeper. Travel safer.</h2>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f) => (
            <div key={f.title} className="glass rounded-2xl p-6 hover:bg-white/10 transition-colors">
              <div className="size-11 rounded-xl bg-gradient-to-br from-gold to-gold/60 grid place-items-center text-gold-foreground mb-5">
                <f.icon className="size-5" />
              </div>
              <h3 className="text-xl mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HIDDEN GEMS */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm uppercase tracking-widest text-gold mb-3">Featured</p>
            <h2 className="text-4xl sm:text-5xl font-semibold">This week's hidden gems</h2>
          </div>
          <Link to="/explore" className="hidden md:inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            View all <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {gems.map((g) => (
            <article key={g.name} className="group rounded-2xl overflow-hidden glass hover:shadow-elevated transition-all">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={g.img}
                  alt={g.name}
                  loading="lazy"
                  width={1024}
                  height={1280}
                  className="size-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-3 left-3 glass rounded-full px-3 py-1 text-xs">{g.tag}</span>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <MapPin className="size-3.5" /> {g.country}
                </div>
                <h3 className="text-lg mt-1.5">{g.name}</h3>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-sm text-gold">{g.price}</span>
                  <div className="flex items-center gap-1 text-xs"><Star className="size-3.5 fill-gold text-gold" /> 4.9</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SAFETY */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="rounded-3xl overflow-hidden glass shadow-elevated">
          <div className="grid lg:grid-cols-2">
            <div className="p-10 lg:p-16">
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-emerald">
                <ShieldCheck className="size-4" /> Safety Center
              </span>
              <h2 className="mt-4 text-4xl sm:text-5xl font-semibold">Travel with confidence, not guesswork.</h2>
              <p className="mt-5 text-muted-foreground">
                Live safety scores, scam alerts, weather, health advisories, local
                customs and emergency contacts — verified by our local network.
              </p>
              <ul className="mt-8 space-y-3 text-sm">
                {["Real-time safe & unsafe zones", "Verified emergency contacts", "Scam & fraud alerts", "Weather and health advisories"].map((t) => (
                  <li key={t} className="flex items-center gap-3">
                    <span className="size-1.5 rounded-full bg-gold" /> {t}
                  </li>
                ))}
              </ul>
              <Link to="/safety" className="mt-10 inline-flex items-center gap-2 rounded-full px-6 py-3 bg-emerald text-emerald-foreground font-medium hover:opacity-90 transition">
                Open Safety Center <ArrowRight className="size-4" />
              </Link>
            </div>
            <div className="relative min-h-[400px] lg:min-h-full">
              <img src={hikeImg} alt="Hiker silhouette at sunrise above the clouds" loading="lazy" width={1024} height={1280} className="absolute inset-0 size-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent to-card/60" />
            </div>
          </div>
        </div>
      </section>

      {/* MEMBERSHIP CTA */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm uppercase tracking-widest text-gold mb-3">Membership</p>
          <h2 className="text-4xl sm:text-5xl font-semibold">Unlock the full continent.</h2>
          <p className="mt-4 text-muted-foreground">From free discovery to platinum concierge — choose how you travel.</p>
        </div>
        <div className="mt-14 grid md:grid-cols-3 gap-5">
          {[
            { name: "Silver", price: "$5", per: "/mo", features: ["Offline maps", "Custom itineraries", "Budget tools"], featured: false },
            { name: "Gold", price: "$15", per: "/mo", features: ["AI travel assistant", "VIP hidden locations", "Hotel & tour discounts", "Emergency concierge"], featured: true },
            { name: "Platinum", price: "$50", per: "/mo", features: ["Dedicated consultant", "Airport assistance", "Exclusive events", "Premium experiences"], featured: false },
          ].map((p) => (
            <div
              key={p.name}
              className={`rounded-3xl p-8 transition-all ${
                p.featured
                  ? "bg-gradient-to-br from-gold/95 to-gold/70 text-gold-foreground shadow-glow scale-[1.02]"
                  : "glass hover:bg-white/10"
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-2xl">{p.name}</h3>
                {p.featured && <span className="text-xs px-2.5 py-1 rounded-full bg-background/20">Most loved</span>}
              </div>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-5xl font-display">{p.price}</span>
                <span className={p.featured ? "text-gold-foreground/70" : "text-muted-foreground"}>{p.per}</span>
              </div>
              <ul className="mt-8 space-y-3 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <Sparkles className="size-3.5" /> {f}
                  </li>
                ))}
              </ul>
              <Link
                to="/membership"
                className={`mt-10 block text-center rounded-full px-6 py-3 font-medium transition ${
                  p.featured
                    ? "bg-background text-foreground hover:opacity-90"
                    : "bg-white/10 hover:bg-white/15"
                }`}
              >
                Choose {p.name}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* COMMUNITY STRIP */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { icon: Users, n: "120k+", l: "Travelers in our community" },
            { icon: Compass, n: "2,400+", l: "Local guides verified" },
            { icon: Heart, n: "98%", l: "Travelers recommend us" },
          ].map((s) => (
            <div key={s.l} className="glass rounded-2xl p-8 flex items-center gap-5">
              <span className="size-14 grid place-items-center rounded-2xl bg-gradient-to-br from-emerald to-emerald/60 text-emerald-foreground">
                <s.icon className="size-6" />
              </span>
              <div>
                <div className="text-3xl font-display">{s.n}</div>
                <div className="text-sm text-muted-foreground">{s.l}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
