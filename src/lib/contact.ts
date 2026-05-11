export const CONTACT = {
  email: "joramalphaeus@gmail.com",
  whatsapp: "254106460037",
  whatsappDisplay: "+254 106 460 037",
  mpesaTill: "5678910", // placeholder Till — update with real till number
  mpesaPaybill: "247247",
  mpesaAccount: "HiddenGems",
  paypal: "https://www.paypal.me/joramalphaeus",
  bank: {
    name: "Equity Bank Kenya",
    account: "0123456789012",
    branch: "Nairobi CBD",
    swift: "EQBLKENA",
  },
};

export const waLink = (msg: string) =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(msg)}`;
