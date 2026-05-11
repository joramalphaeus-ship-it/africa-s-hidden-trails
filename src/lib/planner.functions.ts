import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const Schema = z.object({
  destination: z.string().min(1).max(100),
  days: z.number().int().min(1).max(30),
  budget: z.string().min(1).max(40),
  interests: z.string().max(300).optional().default(""),
});

export const planTrip = createServerFn({ method: "POST" })
  .inputValidator((d) => Schema.parse(d))
  .handler(async ({ data }) => {
    const apiKey = process.env.LOVABLE_API_KEY;
    if (!apiKey) throw new Error("LOVABLE_API_KEY not configured");

    const prompt = `You are an expert African travel concierge for "Hidden Gems Africa". Plan a ${data.days}-day trip to ${data.destination}. Budget tier: ${data.budget}. Traveler interests: ${data.interests || "general exploration"}.

Return a friendly day-by-day itinerary including:
- Hidden / off-the-beaten-path gems (not just popular tourist sites)
- Local food experiences
- Safety tips specific to each area
- Estimated daily costs in USD
- Local guide / community recommendations

Format using markdown with day headings and bullet points.`;

    const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: "You are a warm, knowledgeable African travel concierge. Always emphasize hidden gems, local culture, and traveler safety." },
          { role: "user", content: prompt },
        ],
      }),
    });

    if (!res.ok) {
      const txt = await res.text();
      throw new Error(`AI request failed [${res.status}]: ${txt}`);
    }
    const json = await res.json();
    const content = json.choices?.[0]?.message?.content ?? "No itinerary generated.";
    return { itinerary: content };
  });
