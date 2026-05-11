import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Hidden Gems Africa" },
      { name: "description", content: "Africa's leading intelligent tourism and safety ecosystem. Built with locals, for travelers." },
    ],
  }),
  component: AboutPage,
});

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <p className="text-sm uppercase tracking-widest text-gold mb-3">Our Vision</p>
      <h1 className="text-5xl font-semibold">An Africa fully discovered — safely, fairly, beautifully.</h1>
      <div className="mt-10 space-y-6 text-lg text-muted-foreground leading-relaxed">
        <p>
          Hidden Gems Africa is more than a tourism platform. It is a digital
          tourism economy, a safety intelligence system, a local business
          marketplace and a premium travel ecosystem — built to celebrate the
          continent's authentic places and the people who know them best.
        </p>
        <p>
          We pair traveler trust with local opportunity. Every booking, every
          itinerary and every concierge call channels income back to community
          guides, family-run lodges and small operators who have always been the
          soul of African travel.
        </p>
        <p>
          Powered by AI personalization, M-Pesa-ready payments and a continent-wide
          network of verified partners — we make travel here richer, kinder and
          safer than ever before.
        </p>
      </div>
    </section>
  );
}
