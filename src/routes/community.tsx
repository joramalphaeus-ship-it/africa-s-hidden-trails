import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { toast } from "sonner";
import { PenLine, MapPin } from "lucide-react";

export const Route = createFileRoute("/community")({
  head: () => ({
    meta: [
      { title: "Community Stories — Hidden Gems Africa" },
      { name: "description", content: "Travel stories from explorers across Africa." },
    ],
  }),
  component: Community,
});

type Post = { id: string; title: string; excerpt: string | null; cover_url: string | null; country: string | null; created_at: string; author_id: string };

function Community() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [country, setCountry] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [body, setBody] = useState("");

  useEffect(() => {
    supabase.from("posts").select("*").eq("published", true).order("created_at", { ascending: false })
      .then(({ data }) => setPosts((data as Post[]) || []));
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const { data, error } = await supabase.from("posts").insert({
      author_id: user.id, title, country: country || null, excerpt, body, published: true,
    }).select().single();
    if (error) return toast.error(error.message);
    setPosts([data as Post, ...posts]);
    setOpen(false); setTitle(""); setCountry(""); setExcerpt(""); setBody("");
    toast.success("Story published");
  };

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <p className="text-sm uppercase tracking-widest text-gold mb-2">Community</p>
          <h1 className="text-5xl font-semibold">Stories from the road.</h1>
          <p className="mt-3 text-muted-foreground max-w-xl">Real travelers, real journeys, real hidden gems.</p>
        </div>
        {user ? (
          <button onClick={() => setOpen(true)} className="rounded-full px-5 py-2.5 bg-gradient-to-r from-gold to-gold/80 text-gold-foreground inline-flex items-center gap-2 text-sm font-medium hover:shadow-glow transition">
            <PenLine className="size-4" /> Write a story
          </button>
        ) : (
          <Link to="/auth" className="rounded-full px-5 py-2.5 glass inline-flex items-center gap-2 text-sm">Sign in to share</Link>
        )}
      </div>

      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {posts.length === 0 && (
          <div className="glass rounded-2xl p-10 text-center text-muted-foreground sm:col-span-2 lg:col-span-3">
            No stories yet — be the first to share your African journey.
          </div>
        )}
        {posts.map((p) => (
          <article key={p.id} className="glass rounded-2xl p-6 hover:bg-white/10 transition-colors">
            {p.country && <div className="flex items-center gap-1 text-xs text-muted-foreground"><MapPin className="size-3" /> {p.country}</div>}
            <h3 className="text-xl mt-2">{p.title}</h3>
            {p.excerpt && <p className="mt-3 text-sm text-muted-foreground line-clamp-3">{p.excerpt}</p>}
            <div className="mt-4 text-xs text-muted-foreground">{new Date(p.created_at).toLocaleDateString()}</div>
          </article>
        ))}
      </div>

      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-background/70 backdrop-blur-sm p-4" onClick={() => setOpen(false)}>
          <form onClick={(e) => e.stopPropagation()} onSubmit={submit} className="w-full max-w-xl glass rounded-2xl p-6 space-y-3 shadow-elevated">
            <h2 className="text-2xl">Share your story</h2>
            <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="w-full rounded-xl bg-white/5 border border-border px-4 py-3 outline-none focus:border-gold/60" />
            <input value={country} onChange={(e) => setCountry(e.target.value)} placeholder="Country" className="w-full rounded-xl bg-white/5 border border-border px-4 py-3 outline-none focus:border-gold/60" />
            <input value={excerpt} onChange={(e) => setExcerpt(e.target.value)} placeholder="One-line teaser" className="w-full rounded-xl bg-white/5 border border-border px-4 py-3 outline-none focus:border-gold/60" />
            <textarea required rows={6} value={body} onChange={(e) => setBody(e.target.value)} placeholder="Tell your story…" className="w-full rounded-xl bg-white/5 border border-border px-4 py-3 outline-none focus:border-gold/60" />
            <div className="flex gap-2 justify-end">
              <button type="button" onClick={() => setOpen(false)} className="px-5 py-2.5 rounded-full glass">Cancel</button>
              <button className="px-5 py-2.5 rounded-full bg-gradient-to-r from-gold to-gold/80 text-gold-foreground font-medium">Publish</button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
