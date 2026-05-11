import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { planTrip } from "@/lib/planner.functions";
import { Sparkles, Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

export const Route = createFileRoute("/planner")({
  head: () => ({ meta: [{ title: "AI Trip Planner — Hidden Gems Africa" }] }),
  component: Planner,
});

function Planner() {
  const { user, loading: authLoading } = useAuth();
  const plan = useServerFn(planTrip);
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState(5);
  const [budget, setBudget] = useState("Mid-range ($50-150/day)");
  const [interests, setInterests] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string>("");
  const [error, setError] = useState<string>("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError(""); setResult("");
    try {
      const r = await plan({ data: { destination, days, budget, interests } });
      setResult(r.itinerary);
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally { setLoading(false); }
  };

  if (!authLoading && !user) {
    return (
      <section className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h1 className="text-4xl font-semibold">AI Trip Planner</h1>
        <p className="mt-4 text-muted-foreground">Sign in to use your personal AI travel concierge.</p>
        <Link to="/auth" className="mt-8 inline-flex rounded-full px-6 py-3 bg-gradient-to-r from-gold to-gold/80 text-gold-foreground font-medium">Sign in</Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-5xl px-6 py-12">
      <p className="text-sm uppercase tracking-widest text-gold mb-2">AI Concierge</p>
      <h1 className="text-4xl sm:text-5xl font-semibold">Plan a journey, instantly.</h1>
      <p className="mt-4 text-muted-foreground max-w-2xl">Tell us where you're going. We'll craft a hidden-gem-rich itinerary with safety notes and local picks.</p>

      <form onSubmit={submit} className="mt-10 grid sm:grid-cols-2 gap-4 glass rounded-2xl p-6">
        <input required value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="Destination (e.g. Lamu, Kenya)" className="rounded-xl bg-white/5 border border-border px-4 py-3 outline-none focus:border-gold/60" />
        <input required type="number" min={1} max={30} value={days} onChange={(e) => setDays(Number(e.target.value))} placeholder="Days" className="rounded-xl bg-white/5 border border-border px-4 py-3 outline-none focus:border-gold/60" />
        <select value={budget} onChange={(e) => setBudget(e.target.value)} className="rounded-xl bg-white/5 border border-border px-4 py-3 outline-none focus:border-gold/60">
          <option>Backpacker (under $50/day)</option>
          <option>Mid-range ($50-150/day)</option>
          <option>Premium ($150-400/day)</option>
          <option>Luxury ($400+/day)</option>
        </select>
        <input value={interests} onChange={(e) => setInterests(e.target.value)} placeholder="Interests (food, hiking, culture…)" className="rounded-xl bg-white/5 border border-border px-4 py-3 outline-none focus:border-gold/60" />
        <button disabled={loading} className="sm:col-span-2 rounded-xl py-3 font-medium bg-gradient-to-r from-gold to-gold/80 text-gold-foreground hover:shadow-glow transition disabled:opacity-50 inline-flex items-center justify-center gap-2">
          {loading ? <><Loader2 className="size-4 animate-spin" /> Planning…</> : <><Sparkles className="size-4" /> Generate itinerary</>}
        </button>
      </form>

      {error && <div className="mt-6 rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm">{error}</div>}

      {result && (
        <article className="mt-10 glass rounded-2xl p-8 prose prose-invert max-w-none whitespace-pre-wrap leading-relaxed">
          {result}
        </article>
      )}
    </section>
  );
}
