import { createFileRoute } from "@tanstack/react-router";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

export const Route = createFileRoute("/api/public/mpesa/callback")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const payload = await request.json();
          const cb = payload?.Body?.stkCallback;
          if (!cb) return new Response("ok");

          const checkoutId = cb.CheckoutRequestID as string;
          const code = cb.ResultCode as number;
          const desc = cb.ResultDesc as string;

          let receipt: string | null = null;
          if (code === 0 && cb.CallbackMetadata?.Item) {
            const items = cb.CallbackMetadata.Item as Array<{ Name: string; Value: any }>;
            receipt = items.find((i) => i.Name === "MpesaReceiptNumber")?.Value ?? null;
          }

          const status = code === 0 ? "success" : code === 1032 ? "cancelled" : "failed";

          // Update transaction
          const { data: tx } = await supabaseAdmin
            .from("mpesa_transactions")
            .update({ status, result_desc: desc, mpesa_receipt: receipt })
            .eq("checkout_request_id", checkoutId)
            .select()
            .maybeSingle();

          // On success, upgrade membership tier if reference matches plan
          if (tx && status === "success") {
            const ref: string = tx.reference || "";
            const plan = ref.includes("PLATINUM") ? "platinum" : ref.includes("GOLD") ? "gold" : ref.includes("SILVER") ? "silver" : null;
            if (plan && tx.user_id) {
              await supabaseAdmin.from("profiles").update({ membership: plan }).eq("id", tx.user_id);
            }
          }

          return new Response(JSON.stringify({ ResultCode: 0, ResultDesc: "Accepted" }), {
            headers: { "Content-Type": "application/json" },
          });
        } catch (e) {
          console.error("M-Pesa callback error", e);
          return new Response(JSON.stringify({ ResultCode: 1, ResultDesc: "Error" }), { status: 200, headers: { "Content-Type": "application/json" } });
        }
      },
    },
  },
});
