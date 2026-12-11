export const SITE_URL = "https://iatechweb.vercel.app";
export const CONTACT_EMAIL = "iatechsoftware@gmail.com";

// Sentinel needs ANTHROPIC_API_KEY on the server. Until it is configured,
// every call to action goes to the contact section instead of a broken chat.
export const SENTINEL_ENABLED =
  process.env.NEXT_PUBLIC_SENTINEL_ENABLED === "true";

export function mailto(subject: string): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
}
