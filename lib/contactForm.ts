// Shared by the contact form and its API route.

/** Maximum characters accepted per field. */
export const CONTACT_LIMITS = {
  name: 100,
  email: 254,
  company: 150,
  phone: 40,
  interest: 100,
  message: 5000,
  designSummary: 300,
} as const;

/** Longest accepted machine design picture, as a JPEG data URL. */
export const MAX_DESIGN_PICTURE = 700_000;

/** Hidden field that only bots fill in. */
export const HONEYPOT_FIELD = "hp_leave_blank";
