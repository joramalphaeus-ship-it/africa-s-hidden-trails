import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { createClient } from "@supabase/supabase-js";

const Schema = z.object({
  phone: z.string().regex(/^(2547|2541)\d{8}$/, "Phone must be 2547XXXXXXXX or 2541XXXXXXXX"),
  amount: z.number().int().min(1).max(150000),
  plan: z.enum(["silver", "gold", "platinum"]),
  accessToken: z.string().min(10),
});

const env = (name: string) => {
  const v = process.env[name];
  if (!v) throw new Error(`${name} is not configured`);
  return v;
};

async function getAccessToken() {
  const key = env("MPESA_CONSUMER_KEY");
  const secret = env("MPESA_CONSUMER_SECRET");
  const env_mode = process.env.MPESA_ENV || "sandbox";
  const base = env_mode === "production" ? "https://api.safaricom.co.ke" : "https://sandbox.safaricom.co.ke";
  const auth = Buffer.from(`${key}:${secret}`).toString("base64");
  const r = await fetch(`${base}/oauth/v1/generate/token?grant_type=client_credentials`, {
    headers: { Authorization: `Basic ${auth}` },
  });
  if (!r.ok) throw new Error(`M-Pesa auth failed [${r.status}]: ${await r.text()}`);
  const j = await r.json();
  return { token: j.access_token as string, base };
}

export const initiateStkPush = createServerFn({ method: "POST" })
  .inputValidator((d) => Schema.parse(d))
  .handler(async ({ data }) => {
    // Verify the user's Supabase access token
    const supabase = createClient(env("SUPABASE_URL"), env("SUPABASE_PUBLISHABLE_KEY"), {
      global: { headers: { Authorization: `Bearer ${data.accessToken}` } },
      auth: { persistSession: false, autoRefreshToken: false, storage: undefined },
    });
    const { data: claims, error: claimsErr } = await supabase.auth.getClaims(data.accessToken);
    if (claimsErr || !claims?.claims?.sub) {
      throw new Error("Unauthorized: please sign in again");
    }
    const userId = claims.claims.sub as string;

    const { token, base } = await getAccessToken();

    const shortcode = env("MPESA_SHORTCODE");
    const passkey = env("MPESA_PASSKEY");
    const timestamp = new Date().toISOString().replace(/[-:T.Z]/g, "").slice(0, 14);
    const password = Buffer.from(`${shortcode}${passkey}${timestamp}`).toString("base64");
    const callbackUrl = process.env.MPESA_CALLBACK_URL || "https://example.com/api/public/mpesa/callback";

    const reference = `HGA-${data.plan.toUpperCase()}-${Date.now()}`;

    const r = await fetch(`${base}/mpesa/stkpush/v1/processrequest`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        BusinessShortCode: shortcode,
        Password: password,
        Timestamp: timestamp,
        TransactionType: "CustomerPayBillOnline",
        Amount: data.amount,
        PartyA: data.phone,
        PartyB: shortcode,
        PhoneNumber: data.phone,
        CallBackURL: callbackUrl,
        AccountReference: reference,
        TransactionDesc: `Hidden Gems ${data.plan} membership`,
      }),
    });
    const j = await r.json();
    if (!r.ok || j.ResponseCode !== "0") {
      return { ok: false, message: j.errorMessage || j.ResponseDescription || "STK push failed" };
    }

    await supabase.from("mpesa_transactions").insert({
      user_id: userId,
      phone: data.phone,
      amount: data.amount,
      reference,
      description: `Hidden Gems ${data.plan} membership`,
      checkout_request_id: j.CheckoutRequestID,
      merchant_request_id: j.MerchantRequestID,
      status: "pending",
    });

    return { ok: true, message: "Check your phone to complete payment.", checkoutRequestId: j.CheckoutRequestID };
  });
