import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useServerFn } from "@tanstack/react-start";
import { initiateStkPush } from "@/lib/mpesa.functions";
import { toast } from "sonner";
import { Sparkles, Check, Smartphone, Loader2 } from "lucide-react";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/membership")({
  head: () => ({
    meta: [
      { title: "Membership — Hidden Gems Africa" },
      { name: "description", content: "Free, Silver, Gold and Platinum memberships. Pay with M-Pesa, card or PayPal." },
    ],
  }),
  component: MembershipPage,
});

const plans = [
  { id: "free" as const, name: "Free", price: 0, per: "forever", features: ["Browse destinations", "Basic guides", "Limited reviews"], featured: false },
  { id: "silver" as const, name: "Silver", price: 5, per: "/month", features: ["Offline maps", "Custom itineraries", "Budget tools", "Priority support"], featured: false },
  { id: "gold" as const, name: "Gold", price: 15, per: "/month", features: ["AI travel assistant", "VIP hidden locations", "Hotel & tour discounts", "Emergency concierge"], featured: true },
  { id: "platinum" as const, name: "Platinum", price: 50, per: "/month", features: ["Dedicated consultant", "Airport assistance", "Exclusive events", "Premium experiences"], featured: false },
];

function MembershipPage() {
  const { user } = useAuth();
  const stk = useServerFn(initiateStkPush);
  const [open, setOpen] = useState<null | (typeof plans)[number]>(null);
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const pay = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!open || open.id === "free") return;
    setLoading(true);
    try {
      const { supabase } = await import("@/integrations/supabase/client");
      const { data: sessionData } = await supabase.auth.getSession();
      const accessToken = sessionData.session?.access_token;
      if (!accessToken) throw new Error("Please sign in again");
      // M-Pesa amounts are KES; convert USD price (rough × 130 KES). For demo.
      const amount = Math.max(1, Math.round(open.price * 130));
      const res = await stk({ data: { phone, amount, plan: open.id, accessToken } });
      if (!res.ok) throw new Error(res.message);
      toast.success(res.message);
      setOpen(null); setPhone("");
    } catch (err: any) {
      toast.error(err.message || "Payment failed");
    } finally { setLoading(false); }
  };

  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="text-center max-w-2xl mx-auto">
        <p className="text-sm uppercase tracking-widest text-gold mb-3">Membership</p>
        <h1 className="text-5xl font-semibold">Pick your kind of journey.</h1>
        <p className="mt-4 text-muted-foreground">Cancel anytime. Pay instantly with M-Pesa STK Push.</p>
      </div>

      <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {plans.map((p) => (
          <div key={p.id} className={`rounded-3xl p-8 transition-all flex flex-col ${p.featured ? "bg-gradient-to-br from-gold/95 to-gold/70 text-gold-foreground shadow-glow lg:scale-105" : "glass hover:bg-white/10"}`}>
            <div className="flex items-center justify-between">
              <h3 className="text-2xl">{p.name}</h3>
              {p.featured && <span className="text-xs px-2.5 py-1 rounded-full bg-background/20 inline-flex items-center gap-1"><Sparkles className="size-3" /> Popular</span>}
            </div>
            <div className="mt-6 flex items-baseline gap-1">
              <span className="text-5xl font-display">${p.price}</span>
              <span className={p.featured ? "text-gold-foreground/70" : "text-muted-foreground"}>{p.per}</span>
            </div>
            <ul className="mt-8 space-y-3 text-sm flex-1">
              {p.features.map((f) => <li key={f} className="flex items-center gap-2"><Check className="size-4" /> {f}</li>)}
            </ul>
            {p.id === "free" ? (
              <Link to={user ? "/dashboard" : "/auth"} className={`mt-10 text-center rounded-full px-6 py-3 font-medium transition ${p.featured ? "bg-background text-foreground" : "bg-white/10 hover:bg-white/15"}`}>
                Get started
              </Link>
            ) : !user ? (
              <Link to="/auth" className={`mt-10 text-center rounded-full px-6 py-3 font-medium transition ${p.featured ? "bg-background text-foreground" : "bg-white/10 hover:bg-white/15"}`}>
                Sign in to subscribe
              </Link>
            ) : (
              <button onClick={() => setOpen(p)} className={`mt-10 rounded-full px-6 py-3 font-medium transition inline-flex items-center justify-center gap-2 ${p.featured ? "bg-background text-foreground hover:opacity-90" : "bg-white/10 hover:bg-white/15"}`}>
                <Smartphone className="size-4" /> Pay with M-Pesa
              </button>
            )}
          </div>
        ))}
      </div>

      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-background/70 backdrop-blur-sm p-4" onClick={() => setOpen(null)}>
          <form onClick={(e) => e.stopPropagation()} onSubmit={pay} className="w-full max-w-md glass rounded-2xl p-6 space-y-4 shadow-elevated">
            <h2 className="text-2xl">Pay for {open.name}</h2>
            <p className="text-sm text-muted-foreground">We'll send an STK push to your phone for KES {Math.round(open.price * 130).toLocaleString()}.</p>
            <input
              required
              pattern="^(2547|2541)[0-9]{8}$"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="2547XXXXXXXX"
              className="w-full rounded-xl bg-white/5 border border-border px-4 py-3 outline-none focus:border-gold/60"
            />
            <p className="text-xs text-muted-foreground">Format: 2547XXXXXXXX or 2541XXXXXXXX</p>
            <div className="flex gap-2 justify-end pt-2">
              <button type="button" onClick={() => setOpen(null)} className="px-5 py-2.5 rounded-full glass">Cancel</button>
              <button disabled={loading} className="px-5 py-2.5 rounded-full bg-gradient-to-r from-gold to-gold/80 text-gold-foreground font-medium inline-flex items-center gap-2 disabled:opacity-50">
                {loading ? <><Loader2 className="size-4 animate-spin" /> Sending…</> : "Send STK push"}
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
