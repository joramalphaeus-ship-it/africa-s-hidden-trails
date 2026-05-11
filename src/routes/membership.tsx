import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Sparkles, Check, Smartphone, CreditCard, Building2, Wallet, MessageCircle, Copy, Loader2, ShieldCheck, Plane, Crown, Gem } from "lucide-react";
import { CONTACT, waLink } from "@/lib/contact";

export const Route = createFileRoute("/membership")({
  head: () => ({
    meta: [
      { title: "Membership — Hidden Gems Africa" },
      { name: "description", content: "Free, Silver, Gold and Platinum memberships. Pay with M-Pesa, PayPal, card or bank transfer." },
    ],
  }),
  component: MembershipPage,
});

const plans = [
  {
    id: "free" as const, name: "Free", price: 0, kes: 0, per: "forever",
    features: ["Browse hidden destinations", "Read travel stories", "Basic safety alerts", "Community access"],
    featured: false,
  },
  {
    id: "silver" as const, name: "Silver", price: 5, kes: 650, per: "/month",
    features: ["Offline maps & guides", "Custom 7-day itineraries", "Budget & currency tools", "Email support within 24h", "Save unlimited trips"],
    featured: false,
  },
  {
    id: "gold" as const, name: "Gold", price: 15, kes: 1950, per: "/month",
    features: ["Everything in Silver", "AI travel assistant (24/7)", "VIP hidden locations unlocked", "10–20% partner discounts", "Emergency concierge line", "Priority WhatsApp support"],
    featured: true,
  },
  {
    id: "platinum" as const, name: "Platinum", price: 50, kes: 6500, per: "/month",
    features: [
      "Everything in Gold",
      "Dedicated personal travel consultant",
      "Door-to-door airport pickup & assistance",
      "VIP fast-track immigration support",
      "Private guided tours with vetted experts",
      "Exclusive invite-only cultural events",
      "Helicopter & charter flight bookings",
      "5-star hotel & lodge upgrades",
      "Private safari & wildlife experiences",
      "24/7 multilingual concierge (EN/SW/FR)",
      "Personal safety detail on request",
      "Trip insurance & full medical coverage",
      "Free trip re-planning anytime",
    ],
    featured: false,
    icon: Crown,
  },
];

const methods = [
  { id: "mpesa", label: "M-Pesa", icon: Smartphone, sub: "Lipa na M-Pesa Till / Paybill" },
  { id: "paypal", label: "PayPal", icon: Wallet, sub: "International cards & wallets" },
  { id: "card", label: "Card", icon: CreditCard, sub: "Visa / Mastercard via concierge" },
  { id: "bank", label: "Bank Transfer", icon: Building2, sub: "Equity Bank Kenya" },
  { id: "whatsapp", label: "WhatsApp", icon: MessageCircle, sub: "Chat with admin to pay" },
] as const;

type Method = (typeof methods)[number]["id"];

function MembershipPage() {
  const { user } = useAuth();
  const [open, setOpen] = useState<null | (typeof plans)[number]>(null);
  const [method, setMethod] = useState<Method>("mpesa");
  const [phone, setPhone] = useState("");
  const [receipt, setReceipt] = useState("");
  const [loading, setLoading] = useState(false);

  const copy = (t: string) => { navigator.clipboard.writeText(t); toast.success("Copied"); };

  const submitMpesa = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!open || !user) return;
    setLoading(true);
    try {
      const { error } = await supabase.from("mpesa_transactions").insert({
        user_id: user.id,
        phone: phone || "manual",
        amount: open.kes,
        reference: `HGA-${open.id.toUpperCase()}-${receipt}`,
        description: `Manual ${open.name} payment — receipt ${receipt}`,
        mpesa_receipt: receipt,
        status: "pending",
      });
      if (error) throw error;
      toast.success("Receipt submitted! We'll verify and activate within 1 hour.");
      setOpen(null); setReceipt(""); setPhone("");
    } catch (err: any) {
      toast.error(err.message || "Submission failed");
    } finally { setLoading(false); }
  };

  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="text-center max-w-2xl mx-auto">
        <p className="text-sm uppercase tracking-widest text-gold mb-3">Membership</p>
        <h1 className="text-5xl font-semibold">Pick your kind of journey.</h1>
        <p className="mt-4 text-muted-foreground">Cancel anytime. Multiple payment options — M-Pesa, PayPal, Card, Bank or WhatsApp.</p>
      </div>

      <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {plans.map((p) => {
          const Icon = (p as any).icon;
          return (
          <div key={p.id} className={`rounded-3xl p-8 transition-all flex flex-col ${p.featured ? "bg-gradient-to-br from-gold/95 to-gold/70 text-gold-foreground shadow-glow lg:scale-105" : p.id === "platinum" ? "bg-gradient-to-br from-slate-900 to-slate-800 border border-gold/40" : "glass hover:bg-white/10"}`}>
            <div className="flex items-center justify-between">
              <h3 className="text-2xl flex items-center gap-2">
                {Icon && <Icon className="size-5 text-gold" />}
                {p.name}
              </h3>
              {p.featured && <span className="text-xs px-2.5 py-1 rounded-full bg-background/20 inline-flex items-center gap-1"><Sparkles className="size-3" /> Popular</span>}
              {p.id === "platinum" && <span className="text-xs px-2.5 py-1 rounded-full bg-gold/20 text-gold inline-flex items-center gap-1"><Gem className="size-3" /> Elite</span>}
            </div>
            <div className="mt-6 flex items-baseline gap-1">
              <span className="text-5xl font-display">${p.price}</span>
              <span className={p.featured ? "text-gold-foreground/70" : "text-muted-foreground"}>{p.per}</span>
            </div>
            {p.kes > 0 && <p className={`text-xs mt-1 ${p.featured ? "text-gold-foreground/70" : "text-muted-foreground"}`}>≈ KES {p.kes.toLocaleString()}/mo</p>}
            <ul className="mt-8 space-y-2.5 text-sm flex-1">
              {p.features.map((f) => <li key={f} className="flex items-start gap-2"><Check className="size-4 mt-0.5 shrink-0" /> <span>{f}</span></li>)}
            </ul>
            {p.id === "free" ? (
              <Link to={user ? "/dashboard" : "/auth"} className={`mt-8 text-center rounded-full px-6 py-3 font-medium transition ${p.featured ? "bg-background text-foreground" : "bg-white/10 hover:bg-white/15"}`}>
                Get started
              </Link>
            ) : !user ? (
              <Link to="/auth" className={`mt-8 text-center rounded-full px-6 py-3 font-medium transition ${p.featured ? "bg-background text-foreground" : "bg-white/10 hover:bg-white/15"}`}>
                Sign in to subscribe
              </Link>
            ) : (
              <button onClick={() => { setOpen(p); setMethod("mpesa"); }} className={`mt-8 rounded-full px-6 py-3 font-medium transition inline-flex items-center justify-center gap-2 ${p.featured ? "bg-background text-foreground hover:opacity-90" : p.id === "platinum" ? "bg-gold text-gold-foreground hover:shadow-glow" : "bg-white/10 hover:bg-white/15"}`}>
                Subscribe
              </button>
            )}
          </div>
        );})}
      </div>

      {/* Trust strip */}
      <div className="mt-16 grid sm:grid-cols-3 gap-4">
        {[
          { icon: ShieldCheck, t: "Secure manual verification", d: "Every receipt confirmed by a human within 1 hour." },
          { icon: Plane, t: "Cancel anytime", d: "No commitments. Pause or downgrade in your dashboard." },
          { icon: MessageCircle, t: "Real human support", d: `WhatsApp ${CONTACT.whatsappDisplay} — we reply fast.` },
        ].map((b) => (
          <div key={b.t} className="glass rounded-2xl p-5 flex gap-4 items-start">
            <b.icon className="size-5 text-gold mt-1" />
            <div><div className="font-medium">{b.t}</div><div className="text-sm text-muted-foreground">{b.d}</div></div>
          </div>
        ))}
      </div>

      {/* Payment Modal */}
      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-background/80 backdrop-blur-sm p-4 overflow-y-auto" onClick={() => setOpen(null)}>
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-2xl glass rounded-3xl p-6 sm:p-8 space-y-6 shadow-elevated my-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-gold">Subscribe</p>
                <h2 className="text-3xl mt-1">{open.name} — ${open.price}/mo</h2>
                <p className="text-sm text-muted-foreground mt-1">≈ KES {open.kes.toLocaleString()} per month</p>
              </div>
              <button onClick={() => setOpen(null)} className="text-muted-foreground hover:text-foreground text-2xl leading-none">×</button>
            </div>

            {/* Method tabs */}
            <div className="flex flex-wrap gap-2">
              {methods.map((m) => (
                <button key={m.id} onClick={() => setMethod(m.id)} className={`rounded-full px-4 py-2 text-sm inline-flex items-center gap-2 transition ${method === m.id ? "bg-gold text-gold-foreground" : "glass hover:bg-white/10"}`}>
                  <m.icon className="size-4" /> {m.label}
                </button>
              ))}
            </div>

            {/* M-Pesa manual */}
            {method === "mpesa" && (
              <form onSubmit={submitMpesa} className="space-y-4">
                <div className="rounded-2xl bg-white/5 border border-border p-5 space-y-3 text-sm">
                  <p className="font-medium">Pay via Lipa na M-Pesa</p>
                  <ol className="space-y-2 list-decimal pl-5 text-muted-foreground">
                    <li>Open M-Pesa → <span className="text-foreground">Lipa na M-Pesa</span> → <span className="text-foreground">Pay Bill</span></li>
                    <li>Business no.: <span className="inline-flex items-center gap-2 text-foreground font-mono">{CONTACT.mpesaPaybill} <button type="button" onClick={() => copy(CONTACT.mpesaPaybill)}><Copy className="size-3.5" /></button></span></li>
                    <li>Account: <span className="inline-flex items-center gap-2 text-foreground font-mono">{CONTACT.mpesaAccount}-{open.id.toUpperCase()} <button type="button" onClick={() => copy(`${CONTACT.mpesaAccount}-${open.id.toUpperCase()}`)}><Copy className="size-3.5" /></button></span></li>
                    <li>Amount: <span className="text-foreground font-mono">KES {open.kes.toLocaleString()}</span></li>
                    <li>Enter your M-Pesa PIN and confirm.</li>
                  </ol>
                </div>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Your phone (e.g. 2547XXXXXXXX)" className="w-full rounded-xl bg-white/5 border border-border px-4 py-3 outline-none focus:border-gold/60" />
                <input required value={receipt} onChange={(e) => setReceipt(e.target.value.toUpperCase())} placeholder="Paste M-Pesa confirmation code (e.g. SIA1B2C3D4)" className="w-full rounded-xl bg-white/5 border border-border px-4 py-3 outline-none focus:border-gold/60 font-mono" />
                <button disabled={loading || !receipt} className="w-full rounded-full py-3 font-medium bg-gradient-to-r from-gold to-gold/80 text-gold-foreground inline-flex items-center justify-center gap-2 disabled:opacity-50">
                  {loading ? <><Loader2 className="size-4 animate-spin" /> Submitting…</> : "Submit receipt for verification"}
                </button>
                <p className="text-xs text-muted-foreground text-center">We verify within 1 hour and activate your plan automatically.</p>
              </form>
            )}

            {method === "paypal" && (
              <div className="space-y-3 text-sm">
                <p>Pay <span className="font-mono text-gold">${open.price}</span> securely with PayPal or any international card.</p>
                <a href={`${CONTACT.paypal}/${open.price}USD`} target="_blank" rel="noreferrer" className="block text-center rounded-full py-3 bg-[#0070ba] text-white font-medium hover:opacity-90">
                  Open PayPal Checkout
                </a>
                <p className="text-xs text-muted-foreground">After paying, send the screenshot to our WhatsApp for instant activation.</p>
                <a href={waLink(`Hi! I just paid $${open.price} via PayPal for the ${open.name} plan. My email is ${user?.email}.`)} target="_blank" rel="noreferrer" className="block text-center rounded-full py-3 glass hover:bg-white/10 inline-flex items-center justify-center gap-2 w-full">
                  <MessageCircle className="size-4" /> Send screenshot on WhatsApp
                </a>
              </div>
            )}

            {method === "card" && (
              <div className="space-y-3 text-sm">
                <div className="rounded-2xl bg-white/5 border border-border p-5">
                  <p>Card payments are processed by our concierge for maximum security. Tap below to start a secure card-payment chat.</p>
                </div>
                <a href={waLink(`Hi! I'd like to pay $${open.price} (≈ KES ${open.kes}) for the ${open.name} plan with my card. My email is ${user?.email}.`)} target="_blank" rel="noreferrer" className="block text-center rounded-full py-3 bg-emerald text-emerald-foreground font-medium">
                  Start card payment via WhatsApp
                </a>
              </div>
            )}

            {method === "bank" && (
              <div className="rounded-2xl bg-white/5 border border-border p-5 space-y-2 text-sm">
                <p className="font-medium">Bank transfer details</p>
                <Row label="Bank" value={CONTACT.bank.name} />
                <Row label="Account name" value="Hidden Gems Africa" />
                <Row label="Account no." value={CONTACT.bank.account} copy={(t) => copy(t)} />
                <Row label="Branch" value={CONTACT.bank.branch} />
                <Row label="SWIFT" value={CONTACT.bank.swift} copy={(t) => copy(t)} />
                <Row label="Reference" value={`HGA-${open.id.toUpperCase()}-${user?.email}`} copy={(t) => copy(t)} />
                <p className="text-xs text-muted-foreground pt-2">Email proof of payment to <a className="text-gold" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> for activation.</p>
              </div>
            )}

            {method === "whatsapp" && (
              <div className="space-y-3 text-sm">
                <p>Prefer to handle payment with a real person? Our concierge will guide you through any method.</p>
                <a href={waLink(`Hi! I'd like to subscribe to the ${open.name} plan ($${open.price}/mo). My email is ${user?.email}.`)} target="_blank" rel="noreferrer" className="block text-center rounded-full py-3 bg-emerald text-emerald-foreground font-medium inline-flex items-center justify-center gap-2 w-full">
                  <MessageCircle className="size-4" /> Chat on WhatsApp {CONTACT.whatsappDisplay}
                </a>
                <a href={`mailto:${CONTACT.email}?subject=Subscribe ${open.name}`} className="block text-center rounded-full py-3 glass hover:bg-white/10 w-full">
                  Or email {CONTACT.email}
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

function Row({ label, value, copy }: { label: string; value: string; copy?: (t: string) => void }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-mono inline-flex items-center gap-2">{value}{copy && <button onClick={() => copy(value)}><Copy className="size-3.5" /></button>}</span>
    </div>
  );
}
