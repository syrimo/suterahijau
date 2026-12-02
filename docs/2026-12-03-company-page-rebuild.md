# suterahijau.com rebuild: one company page

Date: 3 December 2026. Branch: `claude/company-page-rebuild-ebdaab`. Not deployed, not merged.
Brief: `orcasym-web/docs/reports/2026-12-03-web-rebuild-plan.md` (sections 1, 3, 4, 5, 6, 7) plus the commander's decisions.

## What changed

One page with anchors: hero, What we make (`#work`), Research (`#research`), Where this goes (`#path`), Work with us (`#contact`), footer. Navigation: Work, Research, Contact, with the existing phone menu (now two lines that turn into an X, Escape closes it).

- **Hero.** Green silk kept as the one signature, at half speed with a gentler pointer ripple. No "SCROLL" cue. Logo smaller and left aligned with the headline. On phones (under 768px or a touch pointer), under reduced motion, or without WebGL, the page shows `silk.jpg` and never downloads Three.js: the shader is now a lazy chunk (`SilkCanvas`), so the first paint is the still image on every device and the live silk fades in over it on desktops.
- **Below the hero.** Off-white paper (`#fcfcfa`), dark ink (`#17191a`), green (`#0f5c3a`) only for small labels and the "Open today" tag. Headlines use the reader's own book serif (Iowan Old Style on Apple devices, Palatino or Georgia elsewhere): nothing to download, no new third party. Body stays Inter. Light theme only (`color-scheme: light`).
- **Motion.** Scroll reveals removed (nothing moves on scroll, per plan section 6). The hero words rise once on load; off under reduced motion.
- **Form.** Labels above fields, new required Reason select (Partner, Research, Investor, Other), sending, success and failure states announced to screen readers. On failure the visitor's text is kept.
- **`api/contact.ts`.** Accepts `reason`, rejects anything outside the four values, puts it in the subject (`[Website] Investor: enquiry from Name`) and the body. A request without a reason (an old cached page) is treated as Other. Same required-field checks as before; there was no other spam protection and none was added. One fix: the Resend SDK returns errors instead of throwing, so the old code answered 200 even when mail failed; it now answers 502 and the page shows the failure state.
- **Head.** Title "Sutera Hijau: an AI lab in Malaysia", new description, Open Graph and Twitter tags pointing at a 1200 x 630 `og.jpg` (silk still, logo, headline), organisation JSON-LD updated (founding date reduced to "2017"; `sameAs` orcasym.com). Sitemap URL and date updated.

## Exact copy

**Title:** Sutera Hijau: an AI lab in Malaysia
**Description:** Sutera Hijau is an AI lab in Cyberjaya, Malaysia, since 2017. We build OrcaSym, a family of AI companions that remember the people they serve, publish our research, and train AI models.
**Share text:** We build AI companions that remember the people they serve, and we train AI models. Cyberjaya, since 2017.

**Nav:** Sutera Hijau · Work · Research · Contact

**Hero**
> An AI lab in Malaysia.
> We build AI companions that remember the people they serve, and we train AI models. Cyberjaya, since 2017.

**What we make** (`#work`)
> OrcaSym.
> A family of AI companions, each made for one kind of life. They remember you, talk with you, and keep what you tell them safe.
> Nora. For your own life. OPEN TODAY (links to nora.orcasym.com)
> Arif. For families, made with children in mind. ON THE WAY
> Ika. For university students and young people. ON THE WAY
> Visit orcasym.com
>
> MODEL TRAINING. Alongside the companions, we train and adapt AI models. If you need a model shaped to your own work, tell us about it.

**Research** (`#research`)
> We publish what we measure.
> Our research log records what we tried, the numbers we measured and what is still not done. The first one is about memory: how a companion keeps what you told it when your device dies, when the company is gone, and when you are.
> Read the research log (https://orcasym.com/lab/immortality/)
> WHAT WE STUDY. Memory that lasts. · Voice in Malay, English and Arabic. · Companions that act for you, with your permission.

**Where this goes** (`#path`)
> First, a companion for one person. Then one that reaches the community around them. Then one that serves a nation. We are at the first step.

**Work with us** (`#contact`)
> Work with us.
> We work with partners who take our companions to market, with institutions on research, and with investors who share the long view. Tell us which you are.
> Partners. Take our companions to market with us.
> Research. Study memory, voice and language with us.
> Investors. Back a lab that plans for the long view.
> Form: Name · Email · Reason (Choose one / Partner / Research / Investor / Other) · Message · Send message
> Sending state: "Sending". Success: "Thank you. We will reply by email." Failure: "That did not send. Please email admin@suterahijau.com."

**Footer**
> Sutera Hijau Academy Sdn. Bhd. (1226682-T) · Cyberjaya, Selangor, Malaysia · admin@suterahijau.com · © {current year} Sutera Hijau Academy Sdn. Bhd.

Copy checks: no long dashes in `src`, `index.html`, `api` or this report; the word "budget" appears nowhere.

## Screenshots

All in `docs/2026-12-03-company-page-rebuild/`, taken from `vite preview` of the production build.

| Section | 1280 wide | 375 wide |
|---|---|---|
| Hero | `1280-1-hero-live.jpg` (live silk) | `375-1-hero.jpg` (still image) |
| Hero, reduced motion | `1280-0-reduced-motion-still.png` (headless Chrome, `--force-prefers-reduced-motion`) | same still as phone |
| Phone menu | | `375-0-menu-open.jpg` |
| What we make | `1280-2-work.jpg`, `1280-2b-model-training.jpg` (taken before a nav alignment fix: the nav wordmark there sits 48px right of the column; fixed since) | `375-2-work.jpg` |
| Research | `1280-3-research.jpg` | `375-3-research.jpg` |
| Where this goes | `1280-4-path.jpg` | `375-4-path.jpg` |
| Work with us | `1280-5-contact.jpg` | `375-5-contact.jpg` |
| Form failure | | `375-6-form-failure.jpg` |
| Form success and footer | `1280-6-form-success-footer.jpg` | `375-7-form-success.jpg`, `375-8-footer.jpg` |
| Share image | `share-image.jpg` (copy of `public/og.jpg`) | |

## Checks run

- `bun run build` (which runs `tsc` first): passes. Main bundle 205 KB (65 KB gzip); Three.js now in a separate 878 KB chunk (234 KB gzip) loaded only on desktop without reduced motion.
- Lint: the repo has no linter configured (no script, no config), so nothing to compare; TypeScript strict passes.
- 1280 and 375: `scrollWidth` equals viewport width at both (no horizontal scroll). At 375 the headline and line end at 351px of 375.
- Nav at 1280 and phone menu at 375: opens, links scroll to their sections, menu closes on tap.
- Links: nora.orcasym.com, orcasym.com, orcasym.com/lab/immortality/ all answer 200; anchors `#work`, `#research`, `#contact` exist; `mailto:` present.
- Reduced motion: headless Chrome DOM has a `<canvas>` without the preference and none with it. Phones: no canvas at 375.
- Form, in the browser with `fetch` stubbed (no mail sent): empty submit blocked by the browser with all four fields invalid and nothing posted; bad email blocked; valid submit posts `{name, email, reason, message}`, shows "Sending" with the button disabled, then success and clears the form; a 500 shows the failure line and keeps the text.
- `api/contact.ts`, dry run with Bun and `fetch` stubbed, so no request reached Resend or the inbox: GET 405; missing fields 400; reason "Spam" 400; reason Investor 200 with subject `[Website] Investor: enquiry from Dry Run`; no reason 200 as Other; Resend error 502.

## Removed

- Sections: What We Believe, the six Initiatives, Follow the Journey (the link to the founder's personal site), Arsenal (tool list).
- Lines: "We build quietly. We ship real things.", the "Est. 2017, Cyberjaya" tagline line, "not a startup, not an agency", the "SCROLL" cue, every long dash.
- Code and assets: `SilkHero.tsx` (shader kept, renamed `SilkCanvas.tsx`), all framer-motion scroll reveals, `public/og.svg` (old "technology incubator" share card), `public/icons.svg` (unused). Dependencies `framer-motion` and `@react-three/drei` (drei was never imported).
- Added: `src/components/Hero.tsx`, `public/og.jpg`, `public/chevron.svg` (select arrow). `public/logo.png` (dark logo, previously unused) is now the footer logo.

## Held back, and why

- **People block, names, titles, photos:** held for Syah; the footer's legal identity is the accountability line.
- **Numbers from the research log:** the log states, for example, "74% answer in top 5 on 34 questions about this store, model-judged" and "48% answer in top 5 on a 30-question LongMemEval subset · retrieval only, not the leaderboard score". Each needs its qualifier to be honest, which makes it too heavy for this block; I used none and link to the log instead. Syah can pick one to add.
- **Model training:** one sentence, no languages or models named (nothing in the sources I could verify). The hero says "we train AI models" rather than the plan's "the models behind them", because I could not confirm the companions run on the lab's own models.
- **Religious text line** from the research list: left out per brief.
- **Partner and client names, deal terms, costs, user numbers, Super/Supreme/Sovereign labels, App Store status, OrcaSMS, OrcaNexus:** none on the page.
- **"Made with children in mind"** for Arif: the plan's own positioning line, but section 7 flags that it commits the lab to child safety work and needs Syah's confirmation. It is on the page now; drop it to "For families." if he has not confirmed.
- **The path block:** kept, as one plain paragraph with no headline slogan and no stage labels. If it still reads as a slogan to Syah, delete `<Path />` from `src/App.tsx`.

## Deploy and roll back (Vercel)

Deploy (trench session):
1. Open a PR from `claude/company-page-rebuild-ebdaab` to `main`. Vercel builds a preview for the branch; check it at 375 and 1280, and send one real form message from the preview to confirm Resend (`RESEND_API_KEY` must be set for Preview, or test after merge).
2. Merge to `main`. Vercel builds and promotes production automatically.
3. Check suterahijau.com, then paste the URL into a WhatsApp or Telegram chat to see the new share card (caches may hold the old one for a while; the Facebook sharing debugger can force a refresh).

Roll back:
- Fastest: Vercel dashboard, project suterahijau, Deployments, pick the last production deployment before the merge, "Promote to Production" (or `vercel rollback` from the CLI). Takes seconds, no rebuild.
- Then, so the next push does not redeploy it: `git revert -m 1 <merge commit>` on `main`.

## Not checked

- A real email through Resend: never sent, by design. The reason field and the 502 path are proven only against a stubbed `fetch`.
- The live silk on a real phone or tablet with a fine pointer, Safari, Firefox: checked only in Chromium (in-app browser and headless Chrome).
- The share card as WhatsApp or Telegram actually render it: needs a public URL.
- Typeface on Windows and Android: the serif stack falls back to Palatino Linotype, Book Antiqua or Georgia; I saw only the Apple rendering (Iowan Old Style).
- Keyboard-only walk through the whole page and a screen reader pass: labels, `aria-live` and the menu's `aria-expanded` are in place but not run with VoiceOver.
- Lighthouse or real first-paint numbers.
- Note for the trench: the still `silk.jpg` is a photograph of light green cloth and the live shader is a darker abstract silk, so phones and desktops see a somewhat different hero. A darker still rendered from the shader would make them match; not done here.
