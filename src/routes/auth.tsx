import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { toast } from "sonner";
import { Compass } from "lucide-react";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [{ title: "Sign in — Hidden Gems Africa" }] }),
  component: AuthPage,
});

function AuthPage() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: window.location.origin + "/dashboard",
            data: { display_name: name || email.split("@")[0] },
          },
        });
        if (error) throw error;
        toast.success("Check your email to confirm your account.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success("Welcome back!");
        navigate({ to: "/dashboard" });
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const google = async () => {
    const r = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin + "/dashboard" });
    if (r.error) toast.error(r.error.message);
    if (!r.error && !r.redirected) navigate({ to: "/dashboard" });
  };

  return (
    <section className="min-h-[80vh] grid place-items-center px-6">
      <div className="w-full max-w-md glass rounded-3xl p-8 shadow-elevated animate-fade-up">
        <Link to="/" className="flex items-center gap-2 mb-8">
          <span className="grid place-items-center size-9 rounded-full bg-gradient-to-br from-gold to-gold/60 text-gold-foreground">
            <Compass className="size-5" />
          </span>
          <span className="font-display text-lg">Hidden Gems <span className="text-gradient-gold">Africa</span></span>
        </Link>
        <h1 className="text-3xl font-semibold">{mode === "signin" ? "Welcome back" : "Start exploring"}</h1>
        <p className="text-sm text-muted-foreground mt-2">
          {mode === "signin" ? "Sign in to access your trips and concierge." : "Create an account to save trips and unlock AI planning."}
        </p>

        <button
          onClick={google}
          type="button"
          className="mt-6 w-full rounded-xl bg-white text-foreground/90 py-3 font-medium hover:opacity-90 transition flex items-center justify-center gap-3"
          style={{ color: "#0f172a" }}
        >
          <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.6 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.3-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 16 19 13 24 13c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.1 35.2 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.1 5.6l6.2 5.2C41.1 35.7 44 30.3 44 24c0-1.3-.1-2.3-.4-3.5z"/></svg>
          Continue with Google
        </button>

        <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex-1 h-px bg-border" /> or <span className="flex-1 h-px bg-border" />
        </div>

        <form onSubmit={submit} className="space-y-3">
          {mode === "signup" && (
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Display name" className="w-full rounded-xl bg-white/5 border border-border px-4 py-3 outline-none focus:border-gold/60" />
          )}
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full rounded-xl bg-white/5 border border-border px-4 py-3 outline-none focus:border-gold/60" />
          <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full rounded-xl bg-white/5 border border-border px-4 py-3 outline-none focus:border-gold/60" />
          <button disabled={loading} className="w-full rounded-xl py-3 font-medium bg-gradient-to-r from-gold to-gold/80 text-gold-foreground hover:shadow-glow transition disabled:opacity-50">
            {loading ? "Please wait…" : mode === "signin" ? "Sign in" : "Create account"}
          </button>
        </form>

        <button onClick={() => setMode(mode === "signin" ? "signup" : "signin")} className="mt-6 text-sm text-muted-foreground hover:text-foreground w-full text-center">
          {mode === "signin" ? "New here? Create an account" : "Already a member? Sign in"}
        </button>
      </div>
    </section>
  );
}
