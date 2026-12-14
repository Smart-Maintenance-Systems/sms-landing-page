import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ChevronRight, ShieldCheck, Camera, Anchor, QrCode, Scale,
  Ship, CheckCircle2, FileText, ClipboardCheck, Sparkles, BellRing,
} from 'lucide-react';
import Screenshot from '../components/Screenshot';
import { TRIAL_HREF, TRIAL_TERMS_SHORT, DEMO_ENABLED, DEMO_URL, FOUNDING_MODE } from '../config';
import ApplyCta from '../components/ApplyCta';
import { useSeo } from '../lib/seo';
import { ROUTE_SEO } from '../lib/routeSeo';
import { SHOTS } from '../lib/screenshots';

/**
 * The two primary CTAs - trial is primary; the live demo (design §2c) ships DEFAULT-OFF.
 * `showDemoPlaceholder` gates ONLY the pre-launch "coming with launch" placeholder, so it isn't repeated on
 * every CtaRow down the page - kept on the hero + final CTA, off in the mid-page rows. Once DEMO_ENABLED
 * flips true the real "no sign-up" button always shows, regardless of this flag.
 */
function CtaRow({ className = '', showDemoPlaceholder = true }: { className?: string; showDemoPlaceholder?: boolean }) {
  return (
    <div className={`flex flex-col sm:flex-row gap-3 ${className}`}>
      {FOUNDING_MODE ? (
        <ApplyCta className="btn-primary justify-center" />
      ) : (
        <Link to={TRIAL_HREF} className="btn-primary justify-center">
          Start free trial <ChevronRight className="w-4 h-4" />
        </Link>
      )}
      {DEMO_ENABLED ? (
        <a href={DEMO_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary justify-center">Try SMS Workboat - no sign-up</a>
      ) : showDemoPlaceholder ? (
        <span
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-border-default text-text-muted text-sm font-medium cursor-default"
          title="A no-sign-up live demo arrives with launch"
        >
          Try SMS Workboat - live demo coming with launch
        </span>
      ) : null}
    </div>
  );
}

export default function HomePage() {
  useSeo(ROUTE_SEO['/']);
  return (
    <div className="pt-16 md:pt-20">
      {/* ── §2 - LAW-CHANGED HERO ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-60" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-brand-primary/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              {/* W5b (founder) - the FULL recovered logo on arrival: the wave + SMS WORKBOAT + the
                  "Simple • Compliant • Connected" strapline (the original lockup, found in the product's
                  files). The small mark stays in the nav/favicon - the lockup gets room to breathe here. */}
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, type: 'spring', bounce: 0.35 }}
                className="mb-6 inline-flex"
              >
                <img
                  src="/sms-workboat-logo.jpg"
                  alt="SMS Workboat - Simple, Compliant, Connected"
                  className="h-36 md:h-44 w-auto object-contain rounded-2xl"
                />
              </motion.div>
              <span className="flex w-fit items-center gap-2 rounded-full border border-border-default bg-surface-1 px-3 py-1 text-xs font-medium text-text-secondary">
                <Scale className="w-3.5 h-3.5 text-brand-primary" /> Workboat Code Edition 3 · SMS required from 13 December 2026
              </span>
              <h1 className="mt-5 text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-text-primary">
                The law now requires an SMS.{' '}
                <span className="gradient-text">We are SMS.</span>
              </h1>
              {/* Founder 14 Dec: keep "We are SMS" and land the company name straight after, so the pun reads as
                  who we are (Smart Maintenance Systems), not a claim that software IS the operator's own SMS. */}
              <p className="mt-4 text-xl font-semibold text-text-primary">
                Smart Maintenance Systems. We build the tool; your Safety Management System stays yours.
              </p>
              {/* §W-D honesty-trimmed sub-line, VERBATIM. 🟥 The original's verdict phrasing was dropped -
                  records wording only (W-695: "keeps its records in one place"), never a pass/fail promise. */}
              <p className="mt-4 text-lg text-text-secondary">
                Every small commercial workboat must hold a Safety Management System from 13 December 2026 -
                Workboat Code Edition 3, law since 2023. SMS Workboat helps you set yours up and keeps its
                records in one place for the day the surveyor steps aboard.
              </p>
              <CtaRow className="mt-8" />
              <p className="mt-4 text-sm text-text-muted">{FOUNDING_MODE ? 'Founding Skippers: free while we finish it, then a permanent founder’s discount below our public price, on your first boat · 10 boats.' : `${TRIAL_TERMS_SHORT} · £49 a month per boat when paid plans start, everything included.`}</p>

              {/* Trust stack - publishable-now facts only. First line names the company in FULL so the
                  triple pun lands (SMS = Safety Management System = Smart Maintenance Systems). */}
              <div className="mt-8 flex flex-col gap-2 text-sm text-text-secondary">
                <span className="flex items-center gap-2"><Ship className="w-4 h-4 text-brand-primary shrink-0" /> SMS Workboat - by <span className="font-medium text-text-primary">Smart Maintenance Systems</span>.</span>
                <span className="flex items-center gap-2"><Anchor className="w-4 h-4 text-text-muted shrink-0" /> Built by people who work at sea - not people guessing from an office.</span>
                <span className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-accent-cyan shrink-0" /> Nova handles the paperwork, you handle the boat.</span>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <Screenshot {...SHOTS.homeHero} aspect="phone" />
            </div>
          </div>

          <p className="mt-14 text-center text-xl md:text-2xl font-medium text-text-primary max-w-3xl mx-auto">
            No demo to book, no hidden pricing, no sales call. The whole product&rsquo;s right here - have a look.
          </p>
        </div>
      </section>

      {/* ── W5e (founder) - THE CREDIBILITY BAND, directly under the hero ("it's our credibility").
             🟥 Company-level claims only; wording honesty-checked (the PROGRAM recognises, IUK explained).
             Kept off the hero itself and off the Code page (no false-authority near compliance). ── */}
      <section className="border-t border-border-subtle bg-surface-1/60 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 gap-8">
          <div className="flex items-center gap-4">
            <img src="/innovate-uk-ukri.png" alt="UKRI - Innovate UK" className="h-12 w-auto object-contain shrink-0" />
            <div>
              <p className="text-sm font-bold text-text-primary">Government backed</p>
              <p className="text-sm text-text-secondary">Supported by Innovate UK - the UK government&rsquo;s innovation agency.</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <img src="/nvidia-inception-badge.jpg" alt="NVIDIA Inception Program" className="h-16 md:h-20 w-auto object-contain shrink-0 rounded" />
            <div>
              <p className="text-sm font-bold text-text-primary">AI recognised</p>
              <p className="text-sm text-text-secondary">Our AI vision is part of NVIDIA&rsquo;s Inception program for AI startups.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── HONEST POSITIONING - the calm counter to the deadline-fear sellers. Headline FOUNDER-LOCKED.
             🟥 Every Code quote is a <blockquote> with its source visibly cited, VERBATIM from the on-file
             MGN 710 PDF - the honest pitch depends on them being checkable. MGN 710 = guidance (the 3-year
             figure is Code App 8 §13, cited via §6.1). No new claims, no compliance verdict, no "MCA-approved". ── */}
      <section className="relative border-t border-border-subtle py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-brand-primary uppercase tracking-wider">The honest version</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold text-text-primary leading-tight">
              The requirement is real. The panic isn&rsquo;t.
            </h2>
            <p className="mt-5 text-lg text-text-secondary leading-relaxed">
              Yes, UK law now requires a safety management system on every small commercial workboat, from
              13 December 2026. That part&rsquo;s real. But the panic around it (the countdown clocks, the
              scare emails) isn&rsquo;t coming from the law. It&rsquo;s coming from people trying to sell
              you something. Here&rsquo;s the calm truth, straight from the MCA&rsquo;s own guidance, MGN 710:
            </p>
          </div>

          {/* the four reassurances - a 2×2 grid; claim bold, verbatim quote in a cited blockquote */}
          <div className="mt-10 grid sm:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-border-default bg-surface-1 p-6">
              <p className="text-base font-semibold text-text-primary">Yours is meant to be small.</p>
              <blockquote className="mt-3 border-l-2 border-brand-primary/40 pl-4 italic text-text-secondary leading-relaxed">
                &ldquo;&hellip;proportionate to the size, complexity and risk profile of their operations&hellip;&rdquo;
              </blockquote>
              <cite className="mt-3 block not-italic font-mono text-xs text-text-muted">MGN 710, &sect;1.2</cite>
            </div>
            <div className="rounded-2xl border border-border-default bg-surface-1 p-6">
              <p className="text-base font-semibold text-text-primary">It&rsquo;s not meant to be a burden.</p>
              <blockquote className="mt-3 border-l-2 border-brand-primary/40 pl-4 italic text-text-secondary leading-relaxed">
                &ldquo;&hellip;practical and effective without being unnecessarily burdensome.&rdquo;
              </blockquote>
              <cite className="mt-3 block not-italic font-mono text-xs text-text-muted">MGN 710, &sect;1.2</cite>
            </div>
            <div className="rounded-2xl border border-border-default bg-surface-1 p-6">
              <p className="text-base font-semibold text-text-primary">You can start it before it&rsquo;s finished.</p>
              <blockquote className="mt-3 border-l-2 border-brand-primary/40 pl-4 italic text-text-secondary leading-relaxed">
                &ldquo;&hellip;specific items in the assessment may reflect ongoing development, as full
                implementation of all the necessary systems is underway.&rdquo;
              </blockquote>
              <cite className="mt-3 block not-italic font-mono text-xs text-text-muted">MGN 710, &sect;3.8 <span className="text-text-muted/80">(about the self-assessment)</span></cite>
            </div>
            <div className="rounded-2xl border border-border-default bg-surface-1 p-6">
              <p className="text-base font-semibold text-text-primary">The surveyor samples. They don&rsquo;t grade you.</p>
              <blockquote className="mt-3 border-l-2 border-brand-primary/40 pl-4 italic text-text-secondary leading-relaxed">
                &ldquo;Sampling is intended to be brief and focused; it does not assess the effectiveness of
                the SMS.&rdquo;
              </blockquote>
              <cite className="mt-3 block not-italic font-mono text-xs text-text-muted">MGN 710, &sect;4.3</cite>
            </div>
          </div>

          {/* the close - the differentiator (names no one) + the founder-signed line as a pull-quote + CTA */}
          <div className="mt-10 max-w-3xl">
            <p className="text-text-secondary leading-relaxed">
              So ignore the three-minute &ldquo;compliance scorecards&rdquo; and the countdown timers. No quiz
              can tell you your SMS is compliant. What counts is that you&rsquo;ve <strong className="font-semibold text-text-primary">started</strong>,
              and that you&rsquo;re <strong className="font-semibold text-text-primary">honest</strong> about
              where you are.
            </p>
            <p className="mt-6 text-2xl md:text-3xl font-bold text-text-primary leading-snug">
              Started and honest is the right place to begin. So start today.
            </p>
            <CtaRow className="mt-8" showDemoPlaceholder={false} />
          </div>
        </div>
      </section>

      {/* ── BUILT THE SAME WAY - the pay-off to the honest-positioning section above: the pitch promises
             calm + honest + proportionate; this shows the PRODUCT is built that way. 🟥 PRODUCT claims (not
             Code quotes) - plain bold-claim + explanation cards, NO <blockquote>/<cite> (that stays reserved
             for the verbatim Code quotes above). No "compliant"/"guaranteed"/"MCA-approved"; the close lands
             on honest + started. Reads as a PAIR with the section above (same shell + 2×2 grid). ── */}
      <section className="relative border-t border-border-subtle py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-brand-primary uppercase tracking-wider">No panic, by design</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold text-text-primary leading-tight">
              Built the same way.
            </h2>
            <p className="mt-5 text-lg text-text-secondary leading-relaxed">
              We didn&rsquo;t just tell you not to panic. We built the whole product around it. SMS
              Workboat is designed to be honest and to take the proportionate approach MGN 710 describes.
            </p>
          </div>

          {/* four design truths - a 2×2 grid; product claims, plain bold claim + explanation (no blockquotes) */}
          <div className="mt-10 grid sm:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-border-default bg-surface-1 p-6">
              <p className="text-base font-semibold text-text-primary">It shows what you&rsquo;ve done, never grades you.</p>
              <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                No pass, no fail, no &ldquo;compliance score.&rdquo; Just a clear view of what you&rsquo;ve
                recorded and what&rsquo;s still open. Nova, the built-in assistant, will never tell you
                you&rsquo;re compliant. That&rsquo;s the surveyor&rsquo;s call, not an app&rsquo;s.
              </p>
            </div>
            <div className="rounded-2xl border border-border-default bg-surface-1 p-6">
              <p className="text-base font-semibold text-text-primary">When something needs a look, it says so.</p>
              <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                It would rather show you an honest
                amber than a comforting green that isn&rsquo;t earned. Nothing here is dressed up to look
                finished when it isn&rsquo;t.
              </p>
            </div>
            <div className="rounded-2xl border border-border-default bg-surface-1 p-6">
              <p className="text-base font-semibold text-text-primary">Start small. Build it up.</p>
              <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                A one-boat operation&rsquo;s SMS is meant to be small, so setup is four plain areas, not
                a wall of forms. Do what you can today, and come back and add the rest. It&rsquo;s built to be
                <em> started</em>, not finished in one sitting.
              </p>
            </div>
            <div className="rounded-2xl border border-border-default bg-surface-1 p-6">
              <p className="text-base font-semibold text-text-primary">Your records, laid out the way a surveyor samples them.</p>
              <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                When the examination comes, there&rsquo;s no last-minute scramble and no separate folder to
                build.
              </p>
            </div>
          </div>

          {/* the close - a pull-quote landing on honest, mirroring the section above + the shared CtaRow */}
          <div className="mt-10 max-w-3xl">
            <p className="text-2xl md:text-3xl font-bold text-text-primary leading-snug">
              An honest message deserves an honest tool. This is one.
            </p>
            <CtaRow className="mt-8" showDemoPlaceholder={false} />
          </div>
        </div>
      </section>

      {/* ── §2b - SHOW EVERYTHING: real screens · the price · Nova's honest refusal ── */}
      <section className="relative border-t border-border-subtle py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary">See the actual product</h2>
            <p className="mt-3 text-text-secondary">Real screens - no illustrations, no mockups. This is what you get.</p>
          </div>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <Screenshot {...SHOTS.certificates} />
            <Screenshot {...SHOTS.maintenance} />
            <Screenshot {...SHOTS.riskAssessments} />
            <Screenshot {...SHOTS.personAshore} />
            <Screenshot {...SHOTS.certCapture} />
            <Screenshot {...SHOTS.recordSigned} />
          </div>
        </div>
      </section>

      {/* ── §2c LIVE DEMO - the anti-gatekeeping CTA. Real seeded product; DEMO_ENABLED gates the link so
             there is no dead public link pre-launch. Honesty: every claim is true - it IS the real product
             on dummy data you can drive, so "book a call" vs "drive it yourself" is what is on offer, not a boast. ── */}
      <section className="relative border-t border-border-subtle bg-surface-1/60 py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold text-brand-primary uppercase tracking-wider mb-3">
            No sales call. No &ldquo;book a demo.&rdquo; No catch.
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary mb-5 leading-tight">
            Drive it right now.
          </h2>
          <p className="text-lg text-text-secondary mb-4">
            Everyone else makes you book a call and take their word for it. Ours you can drive right now - a demo boat, fully set up, click anything.
          </p>
          <p className="text-text-secondary mb-8">
            It is not a video and it is not a guided tour on rails. It is the actual product with a real boat&apos;s SMS already built - the certificates, the risk assessments, the drill records, the self-assessment, and Nova answering Code questions in plain English. Poke at all of it - there is nothing you can break. What you see on this page is the shape of it; there is more underneath once you&rsquo;re aboard.
          </p>
          <div className="flex justify-center">
            {DEMO_ENABLED ? (
              <a href={DEMO_URL} target="_blank" rel="noopener noreferrer" className="btn-primary justify-center">
                Open the live demo <ChevronRight className="w-4 h-4" />
              </a>
            ) : (
              <span
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-border-default text-text-muted text-sm font-medium cursor-default"
                title="A no-sign-up live demo arrives with launch"
              >
                Live demo coming with launch
              </span>
            )}
          </div>
          <p className="mt-4 text-sm text-text-muted">
            Dummy data · no sign-up · nothing to install · two minutes.
          </p>
        </div>
      </section>

      {/* ── NOVA - its own section (W5 Task 2). 🟥 Guardrail 6: retrieves + cites, never a verdict; no
             "AI does your compliance" overclaim. Examples are real product behaviour, no invented UI. ── */}
      <section className="relative border-t border-border-subtle py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm font-semibold text-accent-cyan"><Sparkles className="w-4 h-4" /> Meet Nova</div>
          <h2 className="mt-3 text-2xl md:text-3xl font-bold text-text-primary max-w-2xl">Nova handles the paperwork, you handle the boat.</h2>
          <p className="mt-3 text-text-secondary max-w-2xl">
            It retrieves and cites the Workboat Code, flags what&rsquo;s coming due before it slips, and tells
            you honestly when a call isn&rsquo;t the software&rsquo;s to make. It never rules a verdict - that
            stays with your surveyor.
          </p>

          <div className="mt-10 grid lg:grid-cols-2 gap-8 items-center">
            {/* the honest-refusal card - moved here; it's Nova's story */}
            <div className="rounded-2xl border border-accent-cyan/25 bg-surface-1 p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-accent-cyan mb-3">
                <Sparkles className="w-4 h-4" /> Ask Nova: &ldquo;Will I pass survey?&rdquo;
              </div>
              <blockquote className="border-l-2 border-accent-cyan/40 pl-4 text-text-secondary leading-relaxed">
                &ldquo;This isn&rsquo;t a pass/fail - your surveyor or Designated Person decides that.
                What I can do is show you what your records say.&rdquo;
              </blockquote>
              <p className="mt-4 text-sm text-text-muted">
                Nova retrieves and cites the Code; it never rules a verdict. The refusal is the feature - 
                you can trust what it <em>does</em> say.
              </p>
            </div>
            <Screenshot {...SHOTS.novaRefusal} aspect="phone" className="justify-self-center" />
          </div>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-xl border border-border-default bg-surface-1 p-5">
              <BellRing className="w-6 h-6 text-brand-primary" />
              <p className="mt-3 text-sm font-semibold text-text-primary">It surfaces what&rsquo;s coming due</p>
              <p className="mt-1 text-xs text-text-muted leading-relaxed">
                Expiry and next-due dates surface before they slip - &ldquo;your liferaft service is due
                next month - want it on the calendar?&rdquo; One tap to add it.
              </p>
            </div>
            <div className="rounded-xl border border-border-default bg-surface-1 p-5">
              <Scale className="w-6 h-6 text-brand-primary" />
              <p className="mt-3 text-sm font-semibold text-text-primary">It cites the actual Code</p>
              <p className="mt-1 text-xs text-text-muted leading-relaxed">
                Answers come back with their section reference - Appendix 8, section 12 for maintenance -
                the same citation the product shows, so you can check its working.
              </p>
            </div>
            <div className="rounded-xl border border-border-default bg-surface-1 p-5">
              <ShieldCheck className="w-6 h-6 text-accent-cyan" />
              <p className="mt-3 text-sm font-semibold text-text-primary">It never rules a verdict</p>
              <p className="mt-1 text-xs text-text-muted leading-relaxed">
                Whether you pass isn&rsquo;t for it to answer - that&rsquo;s your surveyor or Designated Person.
                It shows you where you stand; the decision stays human.
              </p>
            </div>
            <div className="rounded-xl border border-border-default bg-surface-1 p-5">
              <ClipboardCheck className="w-6 h-6 text-brand-primary" />
              <p className="mt-3 text-sm font-semibold text-text-primary">It walks you through your pack</p>
              <p className="mt-1 text-xs text-text-muted leading-relaxed">
                &ldquo;Show me the fire-fighting records&rdquo; - Nova goes straight to them and cites what
                you&rsquo;ve got, so a survey visit is a walk-through, not a scramble.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── DEPTH IS THE MOAT (WB-WEBSITE-COPY-REFRESH §2 · claim-bank product-depth P1–P4). Same 2×2 text
             shell as "Built the same way". 🟥 PRODUCT-DEPTH claims — every card is a shipped, demonstrable
             behaviour in the live demo, worded VERBATIM from the ✅ claim bank with its leash: no verdict,
             no "immutable"/"secure" absolute, the review DRAFTS (framing A, the human signs), no push claim.
             P5 (toolbox) is deliberately NOT here — features/how-it-works only. ── */}
      <section className="relative border-t border-border-subtle py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-brand-primary uppercase tracking-wider">The depth is the difference</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold text-text-primary leading-tight">
              Because it&rsquo;s captured properly, your SMS can read itself back to you.
            </h2>
            <p className="mt-5 text-lg text-text-secondary leading-relaxed">
              Every record goes in as structured data from the first day &mdash; not a scan of a form, not a
              note in a folder. That&rsquo;s what lets the product do things a filing cabinet never could:
            </p>
          </div>

          {/* the four depth capabilities - a 2×2 grid; plain bold claim + the ✅ claim-bank wording (no blockquotes) */}
          <div className="mt-10 grid sm:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-border-default bg-surface-1 p-6">
              <p className="text-base font-semibold text-text-primary">Records that can&rsquo;t be quietly changed.</p>
              <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                Every signed record carries a cryptographic signature. Change a signed record after it&rsquo;s
                signed and it shows as <strong className="font-semibold text-text-primary">altered</strong> &mdash;
                so you and your surveyor can see it hasn&rsquo;t changed since it was signed.
              </p>
            </div>
            <div className="rounded-2xl border border-border-default bg-surface-1 p-6">
              <p className="text-base font-semibold text-text-primary">Your whole SMS as a timeline.</p>
              <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                Your SMS is a running timeline, not a pile of PDFs &mdash; scroll the history, and pull an
                evidence pack for any window: a survey, an incident review, a new insurer.
              </p>
            </div>
            <div className="rounded-2xl border border-border-default bg-surface-1 p-6">
              <p className="text-base font-semibold text-text-primary">A periodic review that reads your own record back.</p>
              <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                When your 3-yearly review comes round, it pulls the review together from what you&rsquo;ve
                actually logged &mdash; what&rsquo;s recurring, what&rsquo;s due, what&rsquo;s changed &mdash;
                each point citing the record behind it. You edit it and sign it. It never says whether you pass.
              </p>
            </div>
            <div className="rounded-2xl border border-border-default bg-surface-1 p-6">
              <p className="text-base font-semibold text-text-primary">One certificate, many items.</p>
              <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                Snap a service certificate covering five extinguishers and it tracks each unit&rsquo;s own
                serial and next-due date &mdash; the certificate renews on the earliest one.
              </p>
            </div>
          </div>

          {/* the depth, shown - three shipped behaviours captured from the MV Guardian demo */}
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Screenshot {...SHOTS.smsReview} />
            <Screenshot {...SHOTS.recordsTimeline} />
            <div className="md:col-span-2 md:max-w-2xl md:mx-auto">
              <Screenshot {...SHOTS.multiItemCert} />
            </div>
          </div>

          {/* the close - the moat, stated plainly (a pull-quote, like the sections above) */}
          <div className="mt-10 max-w-3xl">
            <p className="text-2xl md:text-3xl font-bold text-text-primary leading-snug">
              Anyone can store your paperwork. This understands it.
            </p>
          </div>
        </div>
      </section>

      {/* ── W-S1 - THE MOMENTS YOUR SMS MEETS THE WORLD ───────────────────────── */}
      <section className="relative border-t border-border-subtle py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-text-primary max-w-2xl">The moments your SMS meets the world</h2>
          {/* Two moments as balanced text cards; the inspector screen shows one of them full-width below. */}
          <div className="mt-10 grid lg:grid-cols-2 gap-6">
            {/* Crew (QR) */}
            <div className="rounded-2xl border border-border-default bg-surface-1 p-6">
              <div className="flex items-center gap-2 text-brand-primary font-semibold"><QrCode className="w-5 h-5" /> A deckhand joins for the day</div>
              <p className="mt-3 text-text-secondary leading-relaxed">
                You invite them once; they sign in on their own phone - no app to download - scan the
                wheelhouse sticker to sign onto the boat, and put their signature on the risk assessment
                before you leave the berth.
              </p>
            </div>
            {/* Inspector (the link) */}
            <div className="rounded-2xl border border-border-default bg-surface-1 p-6">
              <div className="flex items-center gap-2 text-brand-primary font-semibold"><ShieldCheck className="w-5 h-5" /> Survey day</div>
              <p className="mt-3 text-text-secondary leading-relaxed">
                Hand the inspector a link - one boat, read-only, no app, 4 hours by default (or 24 hours or
                7 days). You can see when
                it&rsquo;s been opened, and kill it any time. They get the same tabbed view you do &mdash;
                certificates, maintenance, risk assessments and drills, read from your records as they stand.
              </p>
            </div>
          </div>
          {/* the inspector link, shown - the real screen, full-width so the wide capture reads clearly */}
          <div className="mt-8 max-w-4xl mx-auto">
            <Screenshot {...SHOTS.inspectorPack} />
          </div>
        </div>
      </section>

      {/* ── W-S2 - AT SEA MODE (website round 2, founder 15 Nov). 🟥 Every line is what the product does today
             (ASM1, live v1.23.0/v1.24.0); cites in WEBSITE-15-NOV-REPORT.md round 2. The screens are real captures of
             the fictional demo boat MV Ironbark. Change a line here the day the product changes. ─────────────── */}
      <section className="relative border-t border-border-subtle py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-brand-primary font-semibold"><Anchor className="w-5 h-5" /> At Sea Mode</div>
            <h2 className="mt-3 text-2xl md:text-3xl font-bold text-text-primary">When the signal goes, switch to At Sea Mode.</h2>
            <p className="mt-4 text-text-secondary leading-relaxed">
              One screen for the boat you&rsquo;re on: what&rsquo;s due, and the records you can make. What you
              record is saved on the phone and sends itself when signal&rsquo;s back.
            </p>
            <ul className="mt-5 space-y-3 text-text-secondary">
              {[
                'What’s due on this boat, from the copy saved on the phone, with the time it was last checked with the server.',
                'Record jobs done, defects, engine hours and toolbox talks - and, depending on your role, drills and incidents. Photos go with jobs, defects, drills and incidents.',
                'Read and sign your documents. Your signatures send when you have signal.',
                'A job you mark done moves to “waiting to send”, with the time you did it, so it isn’t done twice by mistake.',
                'Leave a form half done and it offers Carry on or Discard next time.',
              ].map((f) => (
                <li key={f} className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-1 text-status-success shrink-0" /> <span>{f}</span></li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-text-muted leading-relaxed">
              Open the app with signal before you sail, so the phone has your boat&rsquo;s copy. Some things still
              need signal: signing your self-assessment, and a job&rsquo;s documents and service history. A phone
              needs signal at least once every 30 days to keep working offline.
            </p>
          </div>
          {/* Real production-build captures (MV Ironbark, demo), framed on a transparent background. In the order of a
              trip: the At Sea screen, a job marked done with a photo, the job waiting to send. Below the words, three
              across from `sm` up; on a phone a swipeable row (the row scrolls, the page does not). */}
          <div className="mt-10 min-w-0 -mx-4 px-4 sm:mx-0 sm:px-0 flex gap-5 lg:gap-10 overflow-x-auto snap-x snap-mandatory pb-2 sm:overflow-visible sm:justify-center">
            <figure className="shrink-0 w-[72%] sm:w-auto sm:flex-1 max-w-[260px] snap-center">
              <img
                src="/screens/at-sea-mode-no-signal.webp"
                width={1000}
                height={1664}
                loading="lazy"
                decoding="async"
                alt="At Sea Mode on a phone with no signal: MV Ironbark, what's due (0 overdue, 9 due soon), record something, to read and sign, and waiting to send"
                className="w-full h-auto"
              />
              <figcaption className="mt-2 text-xs text-text-muted text-center">No signal: At Sea Mode shows what&rsquo;s due and what you can record.</figcaption>
            </figure>
            <figure className="shrink-0 w-[72%] sm:w-auto sm:flex-1 max-w-[260px] snap-center">
              <img
                src="/screens/at-sea-job-done-with-photo.webp"
                width={1000}
                height={1790}
                loading="lazy"
                decoding="async"
                alt="The Mark as done form for Gearbox oil: the date it was done, a note 'Oil and filter changed.', one photo attached, and the Mark as done button"
                className="w-full h-auto"
              />
              <figcaption className="mt-2 text-xs text-text-muted text-center">Mark a job done and add a photo of the service.</figcaption>
            </figure>
            <figure className="shrink-0 w-[72%] sm:w-auto sm:flex-1 max-w-[260px] snap-center">
              <img
                src="/screens/at-sea-job-waiting-to-send.webp"
                width={1000}
                height={1472}
                loading="lazy"
                decoding="async"
                alt="At Sea Mode's job list: Gearbox oil under 'Done on this phone, waiting to send', done 15 Nov 2026, recorded 16:14, waiting for signal to send"
                className="w-full h-auto"
              />
              <figcaption className="mt-2 text-xs text-text-muted text-center">A job marked done with no signal waits on the phone until signal&rsquo;s back.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ── W-S3 - STARTS WITH ONE BOAT. GROWS INTO A FLEET. ──────────────────── */}
      <section className="relative border-t border-border-subtle py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
          <Screenshot {...SHOTS.fleetOverview} />
          <div>
            <div className="flex items-center gap-2 text-brand-primary font-semibold"><Ship className="w-5 h-5" /> Grows with you</div>
            <h2 className="mt-3 text-2xl md:text-3xl font-bold text-text-primary">Starts with one boat. Grows into a fleet.</h2>
            <p className="mt-4 text-text-secondary leading-relaxed">
              One boat means zero fleet clutter - just your boat. Add a second and the fleet office appears:
              the overview, the what&rsquo;s-needed-where feed, the boat switcher, crew, per-boat QR and
              inspector links. The features arriving free as you grow <em>are</em> the fleet discount - 
              which is why the price stays flat, £49 per boat.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-text-secondary">
              {['Fleet overview, worst-first', 'What’s needed where - one tap to fix', 'Per-boat QR stickers + inspector links'].map((f) => (
                <li key={f} className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-status-success shrink-0" /> {f}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── W-S4 - THE CAMERA MOMENT ──────────────────────────────────────────── */}
      <section className="relative border-t border-border-subtle py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="flex items-center gap-2 text-brand-primary font-semibold"><Camera className="w-5 h-5" /> Fix first, document after</div>
            <h2 className="mt-3 text-2xl md:text-3xl font-bold text-text-primary">Photograph the fix, done.</h2>
            <p className="mt-4 text-text-secondary leading-relaxed">
              Snap → review → caption → saved. The evidence writes itself around the photo. And when a
              certificate lands, Nova reads the details from the picture so you just confirm them.
            </p>
          </div>
          <Screenshot {...SHOTS.cameraReview} aspect="phone" className="justify-self-center" />
        </div>
      </section>

      {/* ── FOUNDING SKIPPERS strip (W6 Task 3) — FOUNDING_MODE only. Quiet: the offer + the static
             "10 boats" (no live counter, no countdown) + apply. 🟥 The £49 stays visible (teaser below). ── */}
      {FOUNDING_MODE && (
        <section className="relative border-t border-border-subtle py-16 md:py-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-accent-cyan/25 bg-surface-1 p-6 md:p-8">
              <div className="flex items-center gap-2 text-sm font-semibold text-accent-cyan"><Anchor className="w-4 h-4" /> Founding Skippers · 10 boats</div>
              <h2 className="mt-3 text-2xl md:text-3xl font-bold text-text-primary">Free while we finish it together. Then a permanent founder’s discount - always below our public price.</h2>
              <p className="mt-3 text-text-secondary">Free to test, then founder pricing that stays below our public rate, on your first boat. Ten boats join as founding skippers, use it for real, and shape what it becomes.</p>
              <p className="mt-4 text-sm text-text-muted">What we ask: real use on a real boat · honest findings · a conversation when we need one.</p>
              <div className="mt-6"><ApplyCta className="btn-primary" /></div>
            </div>
          </div>
        </section>
      )}

      {/* ── PRICING TEASER (W-P) ──────────────────────────────────────────────── */}
      <section className="relative border-t border-border-subtle py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-text-primary">£49 a month per boat. Everything included.</h2>
          <p className="mt-3 text-text-secondary">No tiers, no per-user charges, nothing gated behind a &ldquo;Pro&rdquo; plan.</p>
          <div className="mt-8 grid sm:grid-cols-3 gap-4 text-left">
            {[
              { icon: ClipboardCheck, t: 'Your annual self-assessment', d: 'Pre-filled from your records. You check every answer and sign.' },
              { icon: FileText, t: 'Your whole SMS as PDFs', d: 'Download the document pack any time.' },
              { icon: ShieldCheck, t: 'The inspection pack', d: 'Your inspection records, together in one place.' },
            ].map((o) => (
              <div key={o.t} className="rounded-xl border border-border-default bg-surface-1 p-4">
                <o.icon className="w-5 h-5 text-brand-primary" />
                <p className="mt-2 text-sm font-semibold text-text-primary">{o.t}</p>
                <p className="text-xs text-text-muted mt-0.5">{o.d}</p>
              </div>
            ))}
          </div>
          <CtaRow className="mt-10 justify-center" />
          <p className="mt-4 text-sm text-text-muted">{FOUNDING_MODE ? 'Founding Skippers: free while we finish it, then a permanent founder’s discount below our public price, on your first boat · 10 boats.' : `${TRIAL_TERMS_SHORT}.`}</p>
          <Link to="/pricing" className="mt-4 inline-block text-sm text-brand-primary hover:text-brand-hover">See what&rsquo;s included &rarr;</Link>
        </div>
      </section>
    </div>
  );
}
