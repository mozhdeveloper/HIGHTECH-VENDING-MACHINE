export const SITE = {
  name: "HIGHTECH Vending Machine",
  url: "https://www.hightechvendingmachine.com",
  tagline: "Smart vending. Better experience.",
  email: "sales@hightechvendingmachine.com",
  phone: "+8618867805350",
  phoneLabel: "+86 188 6780 5350",
};

export const whatsappUrl = (text?: string) =>
  `https://wa.me/${SITE.phone.replace(/\D/g, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const NAV_LINKS = [
  { label: "Machines", href: "/machines" },
  { label: "Payment", href: "/#payment" },
  { label: "Your brand", href: "/#your-brand" },
  { label: "Contact", href: "/#contact" },
];

// Only links with a real destination belong here; empty lists are hidden.
// Example: { name: "Instagram", href: "https://www.instagram.com/..." }
export const SOCIAL_LINKS: { name: string; href: string }[] = [];
// Example: { label: "Privacy policy", href: "/privacy" }
export const LEGAL_LINKS: { label: string; href: string }[] = [];
