// W1 - public-site config.
//
// 🟥 The live-demo CTA (design §2c). LIVE 2026-07-22: the demo environment is deployed (login-free,
// read-only, on the deterministic self-refreshing box), so the "Try SMS Workboat - no sign-up" button is
// switched on and points at the demo entry. Flip DEMO_ENABLED back to false to instantly retire the link
// (the site falls back to the "coming with launch" placeholder — no dead links either way).
export const DEMO_ENABLED = true;
export const DEMO_URL = 'https://demo.smsworkboat.co.uk/workboat-demo';

// Open free trial (founder plan, 2 Dec 2026): "Start free trial" goes straight to the app's self-serve sign-up
// (v1.34: email verification, Terms/Privacy tick, Nova onboarding). 🟥 Deploy this ONLY after v1.34 is live on
// app.smsworkboat.co.uk — before that the page does not exist there and this would be a dead link.
export const TRIAL_HREF = 'https://app.smsworkboat.co.uk/workboat-start-trial';
// The trial terms, said the same way everywhere (founder plan §1, §4; Terms §4 "The trial is free. We will tell
// you before any charge."). No day count: free while development finishes, notice before paid plans, opt-in.
export const TRIAL_TERMS_SHORT = 'Free while we finish development · no card · no obligation to subscribe';

// F3 (Matt, 5 Sept) — a returning user (esp. on desktop) had NO obvious way back IN; Matt could only log in
// by digging the link out of his activation email. A plain "Log in" link in the nav points straight at the
// trial app's sign-in (external — the app is a separate host from this marketing site).
export const LOGIN_URL = 'https://app.smsworkboat.co.uk/workboat-login';

// The quiet SMS-Main cross-sell (design §3) - a mailto until the Main site/route exists (no invented page).
export const MAIN_CONTACT = 'mailto:info@smsystems.uk?subject=SMS%20for%20fleets%20%26%20shore%20operations';
export const CONTACT_EMAIL = 'info@smsystems.uk';
// W36 (founder, 10 Dec 2026): the company page on LinkedIn (page name: Smart Maintenance Systems).
export const LINKEDIN_URL = 'https://www.linkedin.com/company/smart-maintenance-systems/';

// W6 - Founding Skippers pre-launch programme (founder-signed 2026-07-14, spec:
// GROWTH/FOUNDING-SKIPPERS-PROGRAMME.md). While ON: every trial CTA becomes "Apply to be a Founding
// Skipper" (a pre-filled mailto), the pricing page reframes to launch pricing with the founding offer as
// the star, and a quiet founding strip shows on Home. 🟥 Flag OFF restores today's site byte-identically
// (launch day = one flip). The £49 launch price + the Product/Offer JSON-LD NEVER change with this flag -
// the founding deal is an application, not a SKU.
// Founder plan 2 Dec 2026: the limited ten-boat programme is retired in favour of an open free trial.
export const FOUNDING_MODE = false;

// Pre-filled application email (founder picks 10 by hand; a form is over-engineering per the spec).
// 🟦 mailto is fragile (needs a configured mail client — founder hit this on Outlook); a lightweight
// web form is the flagged longer-term fix (pre-outreach gate item 5). Body kept richer so one reply
// gives the founder enough to qualify a Founding Fleet place without a back-and-forth.
const FOUNDING_APPLY_BODY = [
  'Thanks for your interest in a Founding Fleet place — a few quick things so we can see how we can help. No wrong answers.',
  '',
  'Your name:',
  'Company / operation:',
  'Boat(s) — name, type, and what they do:',
  'Where you operate (ports / area):',
  'How do you manage your SMS today? (nothing yet / paper / spreadsheet / another system):',
  'Biggest compliance or paperwork headache right now:',
  'Best phone number to reach you:',
  'Anything else you want us to know:',
  '',
].join('\n');
export const FOUNDING_APPLY_HREF =
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Founding Skipper application')}` +
  `&body=${encodeURIComponent(FOUNDING_APPLY_BODY)}`;
export const FOUNDING_CTA_LABEL = 'Apply to be a Founding Skipper';

// Audit #12 — the reliable replacement for the fragile mailto: a real /apply form that POSTs to the
// in-house endpoint (works on a phone with no mail client). ApplyCta now routes here; the /apply page
// keeps FOUNDING_APPLY_HREF as an explicit "prefer email?" fallback.
export const APPLY_HREF = '/apply';

// Analytics (task #344) — consent-gated. The GA4 Measurement ID is NOT a secret (it appears in the page
// source of any site using GA), so it lives here as a literal like the rest of this config. Microsoft
// Clarity is OFF until a project id is set. Both load ONLY after the visitor accepts the cookie banner
// (components/CookieConsent.tsx) — no analytics cookie is set before consent (UK GDPR / PECR).
export const GA4_MEASUREMENT_ID = 'G-ZZVZR0HQ1P';
export const CLARITY_PROJECT_ID = 'y6uifvw0n8'; // Microsoft Clarity — consent-gated via CookieConsent.tsx

// The trial API base the /apply form POSTs to (POST {API_BASE}/api/public/founding-apply). The endpoint
// is public + rate-limited + honeypot-gated; its CORS union already allows this marketing origin. Literal
// (this config is all literals) — change here + rebuild if the API host moves.
export const API_BASE = 'https://claudesmsapi-production.up.railway.app';
