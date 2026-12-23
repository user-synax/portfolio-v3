/** Single source of truth for identity + outbound contact links. */

export const SITE_URL = "https://synax.me";

export const OWNER = {
  name: "Ayush Choudhary",
  shortName: "Ayush",
  role: "Full-stack web & Android developer",
  location: "New Delhi, India",
  email: "user-synax@proton.me",
  phoneDisplay: "+91 88263 43179",
  phoneE164: "+918826343179",
} as const;

export const EMAIL_URL = `mailto:${OWNER.email}`;

/** WhatsApp click-to-chat with a prefilled message (opens the app or web). */
export function whatsappUrl(message = "Hi Ayush — I'd like to talk about a project.") {
  return `https://wa.me/${OWNER.phoneE164.replace("+", "")}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_URL = whatsappUrl();

export function absoluteUrl(path = "/"): string {
  return new URL(path, SITE_URL).toString();
}
