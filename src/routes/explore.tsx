import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Star } from "lucide-react";
import lagoon from "@/assets/gem-lagoon.jpg";
import culture from "@/assets/gem-culture.jpg";
import waterfall from "@/assets/gem-waterfall.jpg";
import hike from "@/assets/gem-hike.jpg";

export const Route = createFileRoute("/explore")({
  head: () => ({
    meta: [
      { title: "Explore Hidden Gems — Hidden Gems Africa" },
      { name: "description", content: "Browse curated hidden destinations across Africa — coast, culture, nature and adventure." },
    ],
  }),
  component: ExplorePage,
});

const items = [
  { img: lagoon, name: "Wasini Secret Lagoon", country: "Kenya", tag: "Coast", price: "$89" },
  { img: waterfall, name: "Sipi Hidden Falls", country: "Uganda", tag: "Nature", price: "$45" },
  { img: culture, name: "Loita Hills Cultural Walk", country: "Kenya", tag: "Culture", price: "$120" },
  { img: hike, name: "Mt. Meru Sunrise Trek", country: "Tanzania", tag: "Adventure", price: "$210" },
  { img: waterfall, name: "Murchison Backcountry", country: "Uganda", tag: "Nature", price: "$160" },
  { img: lagoon, name: "Funzi Island Sandbank", country: "Kenya", tag: "Coast", price: "$95" },
  { img: hike, name: "Simien Plateau Ridge", country: "Ethiopia", tag: "Adventure", price: "$240" },
  { img: culture, name: "Lamu Old Town Wander", country: "Kenya", tag: "Culture", price: "$70" },
];

const filters = ["All", "Coast", "Nature", "Culture", "Adventure"];

export default function ExplorePage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="max-w-2xl">
        <p className="text-sm uppercase tracking-widest text-gold mb-3">Explore</p>
        <h1 className="text-5xl font-semibold">Find your next hidden chapter.</h1>
        <p className="mt-4 text-muted-foreground">Curated by locals. Verified for safety. Ranked by wonder.</p>
      </div>

      <div className="mt-10 flex flex-wrap gap-2">
        {filters.map((f, i) => (
          <button
            key={f}
            className={`rounded-full px-5 py-2 text-sm transition ${i === 0 ? "bg-gold text-gold-foreground" : "glass hover:bg-white/10"}`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {items.map((g, i) => (
          <article key={i} className="group rounded-2xl overflow-hidden glass hover:shadow-elevated transition-all">
            <div className="relative aspect-[4/5] overflow-hidden">
              <img src={g.img} alt={g.name} loading="lazy" width={1024} height={1280} className="size-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <span className="absolute top-3 left-3 glass rounded-full px-3 py-1 text-xs">{g.tag}</span>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground"><MapPin className="size-3.5" /> {g.country}</div>
              <h3 className="text-lg mt-1.5">{g.name}</h3>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-sm text-gold">from {g.price}</span>
                <div className="flex items-center gap-1 text-xs"><Star className="size-3.5 fill-gold text-gold" /> 4.9</div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
