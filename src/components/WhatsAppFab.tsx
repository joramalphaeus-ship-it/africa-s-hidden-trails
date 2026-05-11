import { MessageCircle } from "lucide-react";
import { CONTACT, waLink } from "@/lib/contact";

export function WhatsAppFab() {
  return (
    <a
      href={waLink("Hi! I'd love to learn more about Hidden Gems Africa.")}
      target="_blank"
      rel="noreferrer"
      aria-label={`Chat on WhatsApp ${CONTACT.whatsappDisplay}`}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full pl-3 pr-4 py-3 bg-emerald text-emerald-foreground shadow-elevated hover:scale-105 transition"
    >
      <MessageCircle className="size-5" />
      <span className="text-sm font-medium hidden sm:inline">Chat with us</span>
    </a>
  );
}
