import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { MapPin, Star, Search } from "lucide-react";
import { destinations } from "@/data/destinations";

export const Route = createFileRoute("/explore")({
  head: () => ({
    meta: [
      { title: "Explore Hidden Gems — Hidden Gems Africa" },
      { name: "description", content: "Browse curated hidden destinations across Africa — coast, culture, nature, wildlife and adventure." },
    ],
  }),
  component: ExplorePage,
});

const filters = ["All", "Coast", "Nature", "Culture", "Adventure", "Wildlife"] as const;

export default function ExplorePage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [q, setQ] = useState("");

  const items = useMemo(() => {
    return destinations.filter((d) => {
      const okFilter = filter === "All" || d.tag === filter;
      const okQuery = !q || `${d.name} ${d.country} ${d.tag}`.toLowerCase().includes(q.toLowerCase());
      return okFilter && okQuery;
    });
  }, [filter, q]);

  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="max-w-2xl">
        <p className="text-sm uppercase tracking-widest text-gold mb-3">Explore</p>
        <h1 className="text-5xl font-semibold">Find your next hidden chapter.</h1>
        <p className="mt-4 text-muted-foreground">Curated by locals. Verified for safety. Ranked by wonder.</p>
      </div>

      <div className="mt-10 glass rounded-full flex items-center gap-3 px-5 py-3 max-w-xl">
        <Search className="size-4 text-muted-foreground" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by country, destination or activity…" className="bg-transparent outline-none flex-1 text-sm" />
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`rounded-full px-5 py-2 text-sm transition ${filter === f ? "bg-gold text-gold-foreground" : "glass hover:bg-white/10"}`}>{f}</button>
        ))}
      </div>

      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {items.map((g) => (
          <article key={g.id} className="group rounded-2xl overflow-hidden glass hover:shadow-elevated transition-all">
            <div className="relative aspect-[4/5] overflow-hidden">
              <img src={g.image} alt={g.name} loading="lazy" className="size-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <span className="absolute top-3 left-3 glass rounded-full px-3 py-1 text-xs">{g.tag}</span>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground"><MapPin className="size-3.5" /> {g.country}</div>
              <h3 className="text-lg mt-1.5">{g.name}</h3>
              {g.blurb && <p className="text-xs text-muted-foreground mt-1.5 line-clamp-2">{g.blurb}</p>}
              <div className="mt-3 flex items-center justify-between">
                <span className="text-sm text-gold">from {g.price}</span>
                <div className="flex items-center gap-1 text-xs"><Star className="size-3.5 fill-gold text-gold" /> 4.9</div>
              </div>
            </div>
          </article>
        ))}
        {items.length === 0 && (
          <div className="col-span-full glass rounded-2xl p-10 text-center text-muted-foreground">No destinations match your search.</div>
        )}
      </div>
    </section>
  );
}
