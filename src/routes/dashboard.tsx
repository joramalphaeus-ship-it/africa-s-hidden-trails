import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { toast } from "sonner";
import { Trash2, Sparkles, MapPin, LogOut, Plus } from "lucide-react";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Your Dashboard — Hidden Gems Africa" }] }),
  component: Dashboard,
});

type Trip = { id: string; destination_name: string; country: string | null; image_url: string | null; notes: string | null };
type Profile = { display_name: string | null; membership: string };

function Dashboard() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [trips, setTrips] = useState<Trip[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/auth" });
  }, [user, loading, navigate]);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const [{ data: t }, { data: p }] = await Promise.all([
        supabase.from("saved_trips").select("*").order("created_at", { ascending: false }),
        supabase.from("profiles").select("display_name,membership").eq("id", user.id).maybeSingle(),
      ]);
      setTrips((t as Trip[]) || []);
      setProfile((p as Profile) || null);
    })();
  }, [user]);

  const addTrip = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !name) return;
    const { data, error } = await supabase.from("saved_trips").insert({
      user_id: user.id, destination_name: name, country: country || null,
    }).select().single();
    if (error) return toast.error(error.message);
    setTrips([data as Trip, ...trips]);
    setName(""); setCountry("");
    toast.success("Trip saved");
  };

  const remove = async (id: string) => {
    const { error } = await supabase.from("saved_trips").delete().eq("id", id);
    if (error) return toast.error(error.message);
    setTrips(trips.filter((t) => t.id !== id));
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    navigate({ to: "/" });
  };

  if (loading || !user) return <div className="min-h-[60vh] grid place-items-center text-muted-foreground">Loading…</div>;

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-widest text-gold mb-2">Dashboard</p>
          <h1 className="text-4xl font-semibold">Hi, {profile?.display_name || user.email?.split("@")[0]}</h1>
          <p className="text-sm text-muted-foreground mt-1 capitalize">Membership: {profile?.membership || "free"}</p>
        </div>
        <div className="flex gap-2">
          <Link to="/planner" className="rounded-full px-5 py-2.5 bg-gradient-to-r from-gold to-gold/80 text-gold-foreground inline-flex items-center gap-2 text-sm font-medium hover:shadow-glow transition"><Sparkles className="size-4" /> AI Planner</Link>
          <button onClick={signOut} className="rounded-full px-5 py-2.5 glass hover:bg-white/10 inline-flex items-center gap-2 text-sm"><LogOut className="size-4" /> Sign out</button>
        </div>
      </div>

      <div className="mt-12 grid lg:grid-cols-3 gap-6">
        <form onSubmit={addTrip} className="glass rounded-2xl p-6 space-y-3 lg:col-span-1 h-fit">
          <h3 className="text-xl">Save a destination</h3>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Destination name" className="w-full rounded-xl bg-white/5 border border-border px-4 py-3 outline-none focus:border-gold/60" />
          <input value={country} onChange={(e) => setCountry(e.target.value)} placeholder="Country" className="w-full rounded-xl bg-white/5 border border-border px-4 py-3 outline-none focus:border-gold/60" />
          <button className="w-full rounded-xl py-3 font-medium bg-emerald text-emerald-foreground inline-flex items-center justify-center gap-2"><Plus className="size-4" /> Add to wishlist</button>
        </form>

        <div className="lg:col-span-2">
          <h2 className="text-2xl mb-4">Saved trips</h2>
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
      </div>
    </section>
  );
}
