import { SITE_NAME, SITE_TAGLINE, SITE_URL, CONTACT_EMAIL } from "./site-config";

// Back-compat wrapper: existing components import { brand }.
// Values come from lib/site-config.ts (env-driven), never hardcoded here.
export const brand = {
  name: SITE_NAME,
  tagline: SITE_TAGLINE,
  url: SITE_URL,
  email: CONTACT_EMAIL,
};
