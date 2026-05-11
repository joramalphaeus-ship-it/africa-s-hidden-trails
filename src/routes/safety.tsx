import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Phone, AlertTriangle, CloudSun, HeartPulse, Scale } from "lucide-react";

export const Route = createFileRoute("/safety")({
  head: () => ({
    meta: [
      { title: "Safety Center — Hidden Gems Africa" },
      { name: "description", content: "Real-time safety scores, scam alerts, emergency contacts, weather and health advisories across Africa." },
    ],
  }),
  component: SafetyPage,
});

const cards = [
  { icon: ShieldCheck, title: "Safe & unsafe zones", desc: "Live colour-coded maps powered by local network reports." },
  { icon: Phone, title: "Emergency contacts", desc: "Country-by-country police, embassy and medical hotlines." },
  { icon: AlertTriangle, title: "Scam alerts", desc: "Daily reports on common tourist scams and how to avoid them." },
  { icon: CloudSun, title: "Weather advisories", desc: "Storms, floods, heat warnings — pulled hourly from official APIs." },
  { icon: HeartPulse, title: "Health guidance", desc: "Vaccinations, malaria zones, water safety, and clinics nearby." },
  { icon: Scale, title: "Local laws & customs", desc: "What to wear, photograph, drink, and respect — at every stop." },
];

export default function SafetyPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="max-w-2xl">
        <p className="text-sm uppercase tracking-widest text-emerald mb-3">Safety Center</p>
        <h1 className="text-5xl font-semibold">Your guardian, before you even land.</h1>
        <p className="mt-4 text-muted-foreground">A unified intelligence layer covering every leg of your journey.</p>
      </div>

      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {cards.map((c) => (
          <div key={c.title} className="glass rounded-2xl p-6 hover:bg-white/10 transition-colors">
            <div className="size-11 rounded-xl bg-gradient-to-br from-emerald to-emerald/60 grid place-items-center text-emerald-foreground mb-5">
              <c.icon className="size-5" />
            </div>
            <h3 className="text-xl mb-2">{c.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
