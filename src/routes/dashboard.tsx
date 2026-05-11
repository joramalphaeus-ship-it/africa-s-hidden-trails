import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { toast } from "sonner";
import { Trash2, Sparkles, MapPin, LogOut, Plus, Crown, Heart, Compass, MessageCircle, Mail, Receipt, Settings, BookOpen } from "lucide-react";
import { CONTACT, waLink } from "@/lib/contact";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Your Dashboard — Hidden Gems Africa" }] }),
  component: Dashboard,
});

type Trip = { id: string; destination_name: string; country: string | null; image_url: string | null; notes: string | null };
type Profile = { display_name: string | null; membership: string };
type Tx = { id: string; amount: number; status: string; reference: string; created_at: string; mpesa_receipt: string | null };

const tierMeta: Record<string, { color: string; label: string; perks: string }> = {
  free: { color: "bg-white/10 text-foreground", label: "Free Explorer", perks: "Upgrade for offline maps, AI planner & VIP gems." },
  silver: { color: "bg-slate-300 text-slate-900", label: "Silver Member", perks: "Offline maps, custom itineraries, budget tools." },
  gold: { color: "bg-gradient-to-r from-gold to-gold/70 text-gold-foreground", label: "Gold Member", perks: "AI assistant, VIP locations, partner discounts." },
  platinum: { color: "bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-500 text-slate-900", label: "Platinum Elite", perks: "Personal consultant, airport pickup, exclusive events." },
};

function Dashboard() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [trips, setTrips] = useState<Trip[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [txs, setTxs] = useState<Tx[]>([]);
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");

  useEffect(() => { if (!loading && !user) navigate({ to: "/auth" }); }, [user, loading, navigate]);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const [{ data: t }, { data: p }, { data: x }] = await Promise.all([
        supabase.from("saved_trips").select("*").order("created_at", { ascending: false }),
        supabase.from("profiles").select("display_name,membership").eq("id", user.id).maybeSingle(),
        supabase.from("mpesa_transactions").select("id,amount,status,reference,created_at,mpesa_receipt").order("created_at", { ascending: false }).limit(5),
      ]);
      setTrips((t as Trip[]) || []);
      setProfile((p as Profile) || null);
      setTxs((x as Tx[]) || []);
    })();
  }, [user]);

  const addTrip = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !name) return;
    const { data, error } = await supabase.from("saved_trips").insert({
      user_id: user.id, destination_name: name, country: country || null,
    }).select().single();
    if (error) return toast.error(error.message);
    setTrips([data as Trip, ...trips]); setName(""); setCountry("");
    toast.success("Trip saved");
  };

  const remove = async (id: string) => {
    const { error } = await supabase.from("saved_trips").delete().eq("id", id);
    if (error) return toast.error(error.message);
    setTrips(trips.filter((t) => t.id !== id));
  };

  const signOut = async () => { await supabase.auth.signOut(); navigate({ to: "/" }); };

  if (loading || !user) return <div className="min-h-[60vh] grid place-items-center text-muted-foreground">Loading…</div>;

  const tier = tierMeta[profile?.membership || "free"];
  const greet = (() => { const h = new Date().getHours(); return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening"; })();

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-widest text-gold mb-2">{greet}</p>
          <h1 className="text-4xl font-semibold">Hi, {profile?.display_name || user.email?.split("@")[0]}</h1>
          <span className={`inline-flex items-center gap-2 mt-3 px-3 py-1.5 rounded-full text-xs font-medium ${tier.color}`}>
            <Crown className="size-3.5" /> {tier.label}
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link to="/planner" className="rounded-full px-5 py-2.5 bg-gradient-to-r from-gold to-gold/80 text-gold-foreground inline-flex items-center gap-2 text-sm font-medium hover:shadow-glow transition"><Sparkles className="size-4" /> AI Planner</Link>
          <Link to="/membership" className="rounded-full px-5 py-2.5 glass hover:bg-white/10 inline-flex items-center gap-2 text-sm"><Crown className="size-4" /> Upgrade</Link>
          <button onClick={signOut} className="rounded-full px-5 py-2.5 glass hover:bg-white/10 inline-flex items-center gap-2 text-sm"><LogOut className="size-4" /> Sign out</button>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat icon={Heart} label="Saved trips" value={trips.length} accent="text-rose-400" />
        <Stat icon={Compass} label="Countries on wishlist" value={new Set(trips.map((t) => t.country).filter(Boolean)).size} accent="text-emerald" />
        <Stat icon={Receipt} label="Payments" value={txs.length} accent="text-gold" />
        <Stat icon={Crown} label="Plan" value={(profile?.membership || "free").toUpperCase()} accent="text-amber-400" small />
      </div>

      {/* Membership card */}
      <div className="mt-6 rounded-3xl p-6 lg:p-8 glass shadow-elevated flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-widest text-gold">Your membership</p>
          <h3 className="text-2xl mt-1">{tier.label}</h3>
          <p className="text-sm text-muted-foreground mt-1 max-w-md">{tier.perks}</p>
        </div>
        {profile?.membership !== "platinum" && (
          <Link to="/membership" className="rounded-full px-6 py-3 bg-gradient-to-r from-gold to-gold/80 text-gold-foreground font-medium inline-flex items-center gap-2 hover:shadow-glow transition">
            <Crown className="size-4" /> Upgrade plan
          </Link>
        )}
      </div>

      {/* Quick actions */}
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <QuickAction to="/explore" icon={Compass} title="Explore gems" desc="Browse curated destinations." />
        <QuickAction to="/planner" icon={Sparkles} title="Plan with AI" desc="Build a custom itinerary." />
        <QuickAction to="/community" icon={BookOpen} title="Read stories" desc="Travel tales from locals." />
        <QuickAction to="/safety" icon={Settings} title="Safety center" desc="Verified zones & alerts." />
      </div>

      {/* Main grid */}
      <div className="mt-12 grid lg:grid-cols-3 gap-6">
        <form onSubmit={addTrip} className="glass rounded-2xl p-6 space-y-3 lg:col-span-1 h-fit">
          <h3 className="text-xl">Save a destination</h3>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Destination name" className="w-full rounded-xl bg-white/5 border border-border px-4 py-3 outline-none focus:border-gold/60" />
          <input value={country} onChange={(e) => setCountry(e.target.value)} placeholder="Country" className="w-full rounded-xl bg-white/5 border border-border px-4 py-3 outline-none focus:border-gold/60" />
          <button className="w-full rounded-xl py-3 font-medium bg-emerald text-emerald-foreground inline-flex items-center justify-center gap-2"><Plus className="size-4" /> Add to wishlist</button>
        </form>

        <div className="lg:col-span-2 space-y-6">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl">Saved trips</h2>
              <span className="text-xs text-muted-foreground">{trips.length} item{trips.length === 1 ? "" : "s"}</span>
            </div>
            {trips.length === 0 ? (
              <div className="glass rounded-2xl p-10 text-center text-muted-foreground">
                No saved trips yet — start exploring and bookmark your dream destinations.
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-4">
                {trips.map((t) => (
                  <div key={t.id} className="glass rounded-2xl p-5 group">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg">{t.destination_name}</h3>
                        {t.country && <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1"><MapPin className="size-3" /> {t.country}</div>}
                      </div>
                      <button onClick={() => remove(t.id)} className="opacity-60 hover:opacity-100 hover:text-destructive transition"><Trash2 className="size-4" /></button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Payment history */}
          {txs.length > 0 && (
            <div>
              <h2 className="text-2xl mb-4">Recent payments</h2>
              <div className="glass rounded-2xl overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-white/5 text-muted-foreground text-xs uppercase">
                    <tr>
                      <th className="text-left px-4 py-3">Date</th>
                      <th className="text-left px-4 py-3">Reference</th>
                      <th className="text-right px-4 py-3">Amount</th>
                      <th className="text-right px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {txs.map((t) => (
                      <tr key={t.id} className="border-t border-border/40">
                        <td className="px-4 py-3 text-muted-foreground">{new Date(t.created_at).toLocaleDateString()}</td>
                        <td className="px-4 py-3 font-mono text-xs">{t.mpesa_receipt || t.reference}</td>
                        <td className="px-4 py-3 text-right">KES {Number(t.amount).toLocaleString()}</td>
                        <td className="px-4 py-3 text-right">
                          <span className={`px-2 py-0.5 rounded-full text-xs ${t.status === "success" ? "bg-emerald/20 text-emerald" : t.status === "pending" ? "bg-gold/20 text-gold" : "bg-destructive/20 text-destructive"}`}>{t.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Concierge */}
          <div className="glass rounded-2xl p-6">
            <h2 className="text-xl mb-2">Need help?</h2>
            <p className="text-sm text-muted-foreground mb-4">Your personal concierge is one tap away.</p>
            <div className="flex flex-wrap gap-2">
              <a href={waLink(`Hi! I'm ${profile?.display_name || user.email}, I need help with my trip.`)} target="_blank" rel="noreferrer" className="rounded-full px-5 py-2.5 bg-emerald text-emerald-foreground text-sm font-medium inline-flex items-center gap-2"><MessageCircle className="size-4" /> WhatsApp {CONTACT.whatsappDisplay}</a>
              <a href={`mailto:${CONTACT.email}`} className="rounded-full px-5 py-2.5 glass hover:bg-white/10 text-sm inline-flex items-center gap-2"><Mail className="size-4" /> Email us</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ icon: Icon, label, value, accent, small }: { icon: any; label: string; value: any; accent: string; small?: boolean }) {
  return (
    <div className="glass rounded-2xl p-5">
      <Icon className={`size-5 ${accent}`} />
      <div className={`mt-3 font-display ${small ? "text-2xl" : "text-3xl"}`}>{value}</div>
      <div className="text-xs text-muted-foreground mt-1">{label}</div>
    </div>
  );
}

function QuickAction({ to, icon: Icon, title, desc }: { to: string; icon: any; title: string; desc: string }) {
  return (
    <Link to={to} className="glass rounded-2xl p-5 hover:bg-white/10 transition group">
      <Icon className="size-5 text-gold" />
      <div className="mt-3 font-medium group-hover:text-gold transition">{title}</div>
      <div className="text-xs text-muted-foreground mt-1">{desc}</div>
    </Link>
  );
}
