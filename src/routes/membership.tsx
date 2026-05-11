import { createFileRoute } from "@tanstack/react-router";
import { Sparkles, Check } from "lucide-react";

export const Route = createFileRoute("/membership")({
  head: () => ({
    meta: [
      { title: "Membership — Hidden Gems Africa" },
      { name: "description", content: "Free, Silver, Gold and Platinum memberships. AI trip planning, concierge, exclusive experiences and more." },
    ],
  }),
  component: MembershipPage,
});

const plans = [
  { name: "Free", price: "$0", per: "forever", features: ["Browse destinations", "Basic guides", "Limited reviews"], featured: false },
  { name: "Silver", price: "$5", per: "/month", features: ["Offline maps", "Custom itineraries", "Budget tools", "Priority support"], featured: false },
  { name: "Gold", price: "$15", per: "/month", features: ["AI travel assistant", "VIP hidden locations", "Hotel & tour discounts", "Emergency concierge"], featured: true },
  { name: "Platinum", price: "$50", per: "/month", features: ["Dedicated consultant", "Airport assistance", "Exclusive events", "Premium experiences"], featured: false },
];

export default function MembershipPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="text-center max-w-2xl mx-auto">
        <p className="text-sm uppercase tracking-widest text-gold mb-3">Membership</p>
        <h1 className="text-5xl font-semibold">Pick your kind of journey.</h1>
        <p className="mt-4 text-muted-foreground">Cancel anytime. Pay with M-Pesa, card or PayPal.</p>
      </div>

      <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {plans.map((p) => (
          <div
            key={p.name}
            className={`rounded-3xl p-8 transition-all flex flex-col ${
              p.featured
                ? "bg-gradient-to-br from-gold/95 to-gold/70 text-gold-foreground shadow-glow lg:scale-105"
                : "glass hover:bg-white/10"
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-2xl">{p.name}</h3>
              {p.featured && (
                <span className="text-xs px-2.5 py-1 rounded-full bg-background/20 inline-flex items-center gap-1">
                  <Sparkles className="size-3" /> Popular
                </span>
              )}
            </div>
            <div className="mt-6 flex items-baseline gap-1">
              <span className="text-5xl font-display">{p.price}</span>
              <span className={p.featured ? "text-gold-foreground/70" : "text-muted-foreground"}>{p.per}</span>
            </div>
            <ul className="mt-8 space-y-3 text-sm flex-1">
              {p.features.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <Check className="size-4" /> {f}
                </li>
              ))}
            </ul>
            <button
              className={`mt-10 rounded-full px-6 py-3 font-medium transition ${
                p.featured ? "bg-background text-foreground hover:opacity-90" : "bg-white/10 hover:bg-white/15"
              }`}
            >
              {p.name === "Free" ? "Get started" : `Choose ${p.name}`}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
