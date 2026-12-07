import { CANONICAL_HOST, OG_IMAGE, type SeoOptions } from './seo';
import { FOUNDING_MODE } from '../config';

/**
 * W3b - SINGLE SOURCE OF TRUTH for per-route SEO. Consumed by BOTH the client `useSeo` hook (runtime, SPA
 * navigations) AND the build-time prerender (`scripts/prerender.mjs`, via `entry-server.tsx`). Because both
 * read this one module, the static per-route HTML and the client head can never drift.
 *
 * 🟥 Guardrails 6+7: schema claims = visible signed claims only. Product/Offer carries the £49 fact and
 * nothing invented (no ratings/reviews); FAQPage is generated from the same visible Q&A copy; every Code
 * answer cites its Appendix-8 section; zero compliance-verdict language anywhere in this file.
 */

// 🟥 Only the signed £49 fact - no ratings/reviews (invented). Mirrors the visible Pricing page copy exactly.
export const PRODUCT_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'SMS Workboat',
  description: 'Safety management system software for the UK Workboat Code Edition 3, for small commercial workboats.',
  brand: { '@type': 'Brand', name: 'SMS Workboat' },
  offers: {
    '@type': 'Offer',
    price: '49.00',
    priceCurrency: 'GBP',
    url: `${CANONICAL_HOST}/pricing`,
    availability: 'https://schema.org/InStock',
    priceSpecification: { '@type': 'UnitPriceSpecification', price: '49.00', priceCurrency: 'GBP', unitText: 'boat per month' },
  },
};

export interface Faq { q: string; a: string; cite?: string }

/**
 * The FAQ corpus (rendered by FaqPage AND turned into FAQPage schema below). 🟥 Every Code-fact answer
 * carries its section citation (same Appendix-8 set the Code page uses); every product answer is TRUE to
 * WB3-CAPABILITY-MAP.md; NO compliance verdict ever appears. These entries also seed the future
 * Website-Nova corpus (K1).
 */
export const FAQS: Faq[] = [
  {
    q: 'Do I legally need a safety management system on my workboat?',
    a: 'Yes. The Workboat Code Edition 3 came into force on 13 December 2023, and under it every small commercial workboat needs a safety management system. What that SMS must contain is set out in the Code itself.',
    cite: 'Workboat Code Edition 3, sections 31.1.1 and 31.2.1',
  },
  {
    q: 'What must my SMS actually include?',
    a: 'The Code lists ten elements: a Safety and Environmental Protection Policy; a Risk Assessment for Safe Working; a Health and Safety Protection Policy; responsibilities of the Master and Personnel; training of Personnel; procedures for safe operation; emergencies; reporting of accidents; maintenance of the vessel and equipment; and review. SMS Workboat gives each one a home and a place to keep its records.',
    cite: 'Workboat Code Edition 3, Appendix 8, section 1.1',
  },
  {
    q: 'What is the person ashore?',
    a: 'The Code says: “The vessel owner/operator shall, in relation to each vessel owned by it or for which it has operational responsibility, designate a person ashore who shall be responsible for monitoring the safe operation of the vessel and, so far as it may affect safety, the efficient operation of the vessel.” SMS Workboat has a Person Ashore surface where you record who that is.',
    cite: 'Workboat Code Edition 3, Appendix 8, section 6.1',
  },
  {
    q: 'Do my crew need any training or familiarisation?',
    a: 'Yes - before the first occasion of working on the vessel, each worker must receive appropriate familiarisation training and instruction in on-board procedures. SMS Workboat keeps a per-crew familiarisation register, and a login-holding crew member can countersign their own record.',
    cite: 'Workboat Code Edition 3, Appendix 8, section 7.2',
  },
  {
    q: 'Do I have to record drills?',
    a: 'Yes. Exercises in the identified emergency situations must be carried out and recorded, including the names of those who took part. SMS Workboat lets you record who took part in each drill.',
    cite: 'Workboat Code Edition 3, Appendix 8, section 10.5',
  },
  {
    q: 'What about maintenance records?',
    a: 'The Code asks you to develop documented inspection and maintenance procedures - you set the frequency - and to record all inspections and maintenance. SMS Workboat is a maintenance log that derives its own due dates and keeps a record of each job done.',
    cite: 'Workboat Code Edition 3, Appendix 8, section 12.2',
  },
  {
    q: 'What happens at an inspection or survey?',
    a: 'MGN 710 says: “Sampling is intended to be brief and focused; it does not assess the effectiveness of the SMS. Instead, sampling verifies that the demonstration accurately reflects implementation in practice. The CA’s sample, when based on a self-assessment, should focus on items explicitly referenced in the self-assessment. Some items may require brief follow-up, such as asking how a response was determined or viewing simple supporting evidence.” SMS Workboat lets you pull your inspection records together when you need them, and gives you a read-only inspector link - one boat, no app, four hours by default (or 24 hours or 7 days if you choose) - that shows you when it has been opened and can be revoked any time. Whether you comply is your surveyor’s or Designated Person’s decision, not ours.',
    cite: 'MGN 710 (M), section 4.3',
  },
  {
    q: 'How long does it take to set up?',
    a: 'Get your SMS set up in an afternoon, on your phone. You photograph certificates you already have and Nova reads the details off the picture so you just confirm them; your documents start from Workboat-Code templates rather than a blank page.',
  },
  {
    q: 'What does it cost?',
    a: FOUNDING_MODE
      ? '£49 a month per boat at launch, everything included - no tiers, no per-user charges, nothing gated behind a “Pro” plan. Right now we run a Founding Skippers programme: 10 boats use SMS Workboat free while we finish it together, then keep a permanent founder’s discount that stays below our public price.'
      : '£49 a month per boat, everything included - no tiers, no per-user charges, nothing gated behind a “Pro” plan. It is free to use while we finish development - no card, and no obligation to subscribe. We will tell you well before paid plans start, and you choose whether to subscribe.',
  },
  {
    q: 'Does it work offline, out on the water?',
    a: 'For the everyday records, yes. Open the app with signal before you sail so the phone has a copy of your boat. When the signal goes, At Sea Mode gives you one screen with what is due on the boat and the records you can make: jobs done, defects, engine hours and toolbox talks, and, depending on your role, drills and incidents, with photos. You can also read and sign your documents. It all saves on the phone, shows as waiting to send, and sends itself when signal is back. Some things still need signal, such as signing your self-assessment and opening a job’s documents and service history. A phone needs signal at least once every 30 days to keep working offline.',
  },
  {
    q: 'How does crew sign onto a boat?',
    a: 'You invite a crew member once; they sign in on their own phone - no app to download - then scan the wheelhouse QR sticker to sign onto the boat, and can put their signature on the risk assessment or documents they need to acknowledge. Crew read and self-sign; they don’t change your records. (The no-login links are for inspectors, not crew signatures.)',
  },
  {
    q: 'I only have one boat - is this overkill?',
    a: 'No. With one boat there is zero fleet clutter - just your boat. The fleet office (overview, the what’s-needed-where feed, the switcher, crew, per-boat QR and inspector links) only appears when you add a second boat.',
  },
  {
    q: 'What if I run a fleet?',
    a: 'Add a second boat and the fleet office appears automatically. The price stays flat at £49 per boat - the features that arrive as you grow are already included, which is the fleet discount.',
  },
  {
    q: 'Can I get my documents out - do I own my data?',
    a: 'You can download your whole SMS as a PDF document pack any time, and pull your inspection records together when you need them. Your records are yours.',
  },
];

export const FAQ_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.cite ? `${f.a} (${f.cite}.)` : f.a },
  })),
};

/**
 * Every crawlable route → its head. `path` doubles as the sitemap/prerender key. 🟥 Titles/descriptions are
 * the exact copy the pages already showed; moving them here is a de-dup, not a wording change.
 */
export const ROUTE_SEO: Record<string, SeoOptions> = {
  '/': {
    title: 'The law now requires an SMS. We are the SMS. | SMS Workboat',
    description: FOUNDING_MODE
      ? 'UK law now requires a safety management system on every small commercial workboat (Workboat Code Edition 3). Get your SMS set up in an afternoon, on your phone. £49 a month per boat at launch, everything included. Founding Skippers: free while we finish it, then a permanent founder’s discount below our public price - 10 boats.'
      : 'UK law now requires a safety management system on every small commercial workboat (Workboat Code Edition 3). Get your SMS set up in an afternoon, on your phone. £49 a month per boat, everything included. Free while we finish development, no card.',
    path: '/',
  },
  '/how-it-works': {
    title: 'How SMS Workboat works - get your SMS set up in an afternoon',
    description:
      'Three steps in owner language: capture what you have, let it author your documents from Workboat-Code templates, then sign your annual self-assessment. On your phone, on your boat.',
    path: '/how-it-works',
  },
  '/pricing': {
    title: 'Pricing - £49 a month per boat, everything included | SMS Workboat',
    description: FOUNDING_MODE
      ? '£49 flat per boat per month at launch. No tiers, no per-user charges, nothing gated. Founding Skippers: free while we finish it, then a permanent founder’s discount below our public price - 10 boats. Pre-fills your annual self-assessment from your records for you to check and sign, downloads your whole SMS as PDFs, and pulls your inspection records together when you need them.'
      : '£49 flat per boat per month. No tiers, no per-user charges, nothing gated. Free while we finish development, no card. Pre-fills your annual self-assessment from your records for you to check and sign, downloads your whole SMS as PDFs, and pulls your inspection records together when you need them.',
    path: '/pricing',
    jsonLd: PRODUCT_JSONLD,
  },
  '/code': {
    title: 'Workboat Code Edition 3 explained - what your SMS must include | SMS Workboat',
    description:
      'What the Workboat Code Edition 3 (in force 13 December 2023) actually requires of a small commercial workboat: the safety management system elements, quoted verbatim with their Appendix 8 section references. Plain, factual, cited - never a verdict.',
    path: '/code',
  },
  '/faq': {
    title: 'SMS Workboat FAQ - the Workboat Code, setup, crew, pricing',
    description:
      'Honest answers to what workboat owners actually ask: do I need an SMS, what is a Person Ashore, what happens at a survey, how long setup takes, what it costs, offline, crew, fleet. Code facts cited; never a compliance verdict.',
    path: '/faq',
    jsonLd: FAQ_JSONLD,
  },
  '/about': {
    title: 'Why SMS Workboat - built from inside the industry',
    description:
      'Built by its founders between jobs at sea. Its AI cites the Workboat Code and never rules a verdict. No demo to book, no hidden pricing - the whole product is on the site to see.',
    path: '/about',
  },
  '/privacy': {
    title: 'Privacy notice - SMS Workboat',
    description:
      'What personal data SMS Workboat holds, why, who else receives it, and your rights over it - in plain English, written for UK data protection law (UK GDPR / Data Protection Act 2018).',
    path: '/privacy',
  },
  '/terms': {
    title: 'Terms of service - SMS Workboat',
    description:
      'The plain-English terms for using SMS Workboat: what it is (a tool to build and maintain your SMS) and isn\'t (a guarantee of passing survey), the free trial, your records, data processing, and liability.',
    path: '/terms',
  },
  '/privacy/v1': {
    title: 'Privacy notice, version 1 (15 November 2026) - SMS Workboat',
    description: 'An earlier version of the SMS Workboat privacy notice, kept for reference.',
    path: '/privacy/v1',
  },
  '/terms/v1': {
    title: 'Terms of service, version 1 (15 November 2026) - SMS Workboat',
    description: 'An earlier version of the SMS Workboat terms of service, kept for reference.',
    path: '/terms/v1',
  },
  '/apply': {
    title: 'Apply to be a Founding Skipper | SMS Workboat',
    description:
      'Apply for one of ten Founding Skipper places. Tell us about your boat and your biggest compliance headache - we read every application by hand.',
    path: '/apply',
  },
};

/** Routes that get their own prerendered HTML file + a sitemap entry (the crawlable set). */
export const PRERENDER_ROUTES = Object.keys(ROUTE_SEO);

// --- pure head-tag string builder (no DOM): the prerender injects this; useSeo mirrors it at runtime ---

function escAttr(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function escText(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
/** JSON-LD in a <script> - neutralise any `</script>`/`<` so the block can't break out. */
function jsonLdScript(data: object): string {
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return `<script type="application/ld+json">${json}</script>`;
}

/**
 * The exact per-route head tags, as an HTML string, for build-time injection. Mirrors `useSeo` field-for-field
 * so the static HTML and the hydrated client agree.
 */
export function renderHeadTags(path: string): string {
  const seo = ROUTE_SEO[path];
  if (!seo) return '';
  const url = `${CANONICAL_HOST}${seo.path}`;
  const title = escText(seo.title);
  const desc = escAttr(seo.description);
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${desc}" />`,
    `<link rel="canonical" href="${escAttr(url)}" />`,
    `<meta property="og:title" content="${escAttr(seo.title)}" />`,
    `<meta property="og:description" content="${desc}" />`,
    `<meta property="og:url" content="${escAttr(url)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:image" content="${escAttr(OG_IMAGE)}" />`,
    `<meta property="og:site_name" content="SMS Workboat" />`,
    `<meta name="twitter:card" content="summary" />`,
    `<meta name="twitter:title" content="${escAttr(seo.title)}" />`,
    `<meta name="twitter:description" content="${desc}" />`,
    `<meta name="twitter:image" content="${escAttr(OG_IMAGE)}" />`,
  ];
  if (seo.jsonLd) {
    const blocks = Array.isArray(seo.jsonLd) ? seo.jsonLd : [seo.jsonLd];
    for (const b of blocks) tags.push(jsonLdScript(b));
  }
  return tags.join('\n    ');
}
