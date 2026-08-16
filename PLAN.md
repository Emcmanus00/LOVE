# Fade — Bot-Free Verified Dating App

## Product & Pain Point
- **Pain:** Dating apps are overrun with bots, catfish, and AI personas. Gen Z is exhausted matching with fakes.
- **Product:** Fade — a dating app where every member is verified real (proof of life). Wedge: "the dating app with no bots."
- **Differentiator vs Tinder/Hinge:** verification-first. No profile goes live until you're verified human.
- **Signup goal:** fast beta waitlist → drip invites → viral referral loop.

## Tagline & Hook
- **Brand tagline:** "Only real people on here."
- **Landing hook:** "Done matching with bots?"
- **Alt taglines:** "Everyone's verified. Nobody's a bot." / "A dating app where everyone is actually a person." / "Verified people only."

## Brand & Logo
- **Wordmark:** "Fade" in a heavy condensed black display face, tight tracking. Clean, editorial — no rubber-stamp gimmick.
- **Mark:** a small polaroid frame icon (the app icon). The verified concept lives in-product (a small checkmark seal on profiles), not screamed on the logo.
- **App icon:** a polaroid frame with a black heart + a small minimal red checkmark seal (no text ring).
- **Logo concept (rendered, v2):** `assets/brand/fade-logo-wordmark-v2.png` + `assets/brand/fade-app-icon-v2.png`.

## Colors
| Token | Hex | Use |
|---|---|---|
| paper | `#F3EEE2` | page background (photo-album/kraft) |
| polaroid | `#FBF8F1` | polaroid frame, cards |
| ink | `#161616` | text, marker |
| verified-red | `#FF3B30` | hero/CTA, "VERIFIED" stamp, hearts |
| film-orange | `#FFC247` | stamp accent, highlighter marks |
| slate | `#6B7280` | secondary text, "bot/reject" counter-signal |

Add a subtle paper-grain SVG noise overlay on `paper` for the tangible feel.

## Typography (4-tier system — ismygirlabop density, different metaphor)
- **Display** (wordmark, headlines): `Anton` or `Archivo Black` — heavy condensed.
- **Handwritten** (polaroid captions, stamps, personality): `Caveat` or `Permanent Marker` — the signature voice.
- **Mono** (photo-booth timestamps, "ROLL #4421", verification metadata): `Space Mono` or `JetBrains Mono`.
- **Body**: `Inter` (or `Space Grotesk`).
- Load via `next/font`; self-host for performance.

## Design System & Mobile-First
- **Metaphor:** polaroid + photo-booth strip. Profile photos are polaroids with handwritten captions. Matches render as a vertical 4-frame photo-booth strip. Verification = "developing a photo" loading state.
- **Mobile-first:** single column, vertical scroll, thumb-reach sticky bottom CTA, big tap targets, 9:16 shareable "verified" polaroid card.
- **Components:** `Polaroid`, `PhotoStrip`, `Stamp` (rotated, inked), `VerifiedSeal`, `MarkerCaption`, `PaperBackground`, `BoothTimestamp`.
- **Motion (Framer Motion):** polaroid drop-in, stamp press, photo "developing" reveal, strip slide.
- **Density bar:** stamps, margin notes, micro-copy ("100% VERIFIED", "NO BOTS HERE", "ROLL #"), tilted tape — match ismygirlabop personality density, photo-booth themed.

## Landing Page — Copy & Design (mobile-first, pain-point-centered)

Voice: confident, understated, dry, specific. Honest about the burnout (Hinge-style). No puns, no exclamation points, no cheese. Pain point leads. Polaroid/photo-booth metaphor throughout.

### Section 1 — Hero
- **Eyebrow (mono):** `ROLL #0001`
- **Headline (display):** Done matching with bots?
- **Subhead (body):** Fade is a dating app where everyone is verified. No bots, no catfish, no AI personas. If you can't prove you're real, you can't join.
- **Primary CTA:** Save my spot
- **Micro-copy under CTA:** Free in beta · one field · skip the line with referrals
- **Visual:** a 4-frame polaroid photo-booth strip of real people, paper-grain background.
- **Signup capture (in-hero):** single field — email *or* phone — + "Save my spot" button.

### Section 2 — The Pain
- **Eyebrow:** THE PROBLEM
- **Headline:** Half your matches aren't real.
- **Body:** Open any dating app and half the people aren't people. Bots, catfish, AI-generated faces. You text for a week before you realize it's not a human. We got tired of it, so we built the app where that can't happen.
- **3 pain polaroids (marker captions):**
  - "Matched. Texted a week. It was a bot."
  - "Her photos were AI."
  - "He was three different people."

### Section 3 — The Proof (how it works)
- **Eyebrow:** HOW IT WORKS
- **Headline:** Everyone on here is verified.
- **3 photo-booth frames:**
  1. **Take a live selfie** — we check it's you, not a photo of a photo.
  2. **A person reviews it** — then you're in.
  3. **You only see verified people** — bots can't get past step one.

### Section 4 — The Strip
- **Eyebrow:** THE STRIP
- **Headline:** Your matches, on a strip.
- **Body:** No grid of headshots. Matches show up as a photo-booth strip — one real person per frame.
- **Visual:** animated photo-booth strip sliding frame-by-frame.

### Section 5 — Social proof
- **Eyebrow:** REAL PEOPLE
- **Headline:** Verified one by one.
- **Visual:** creator polaroids with marker captions + small verified checkmarks.

### Section 6 — Objections / FAQ
- **"Is this free?"** — Free in beta. There will always be a free tier.
- **"How do you know I'm real?"** — A live selfie and a human review. We don't store your ID.
- **"What if I'm shy?"** — You control who sees your photos. Verifying isn't the same as having a public profile.
- **"Isn't this just Hinge?"** — Hinge lets anyone on. We don't let bots on at all.

### Section 7 — Final CTA + signup
- **Headline:** Match with people, not bots.
- **Subhead:** Join the waitlist. Get verified first.
- **Form:** single field (email or phone) + "Save my spot" button.
- **Post-submit state:** "You're #1,247. Refer a friend to move up." + shareable polaroid card.

### Section 8 — Footer
- Minimal: wordmark + "Only real people on here." + small print. (No cheese.)

## Signup Collection Mechanism
1. **Single-field capture** (hero + final CTA): email *or* phone only. No name, no password up front — friction kills conversion.
2. **Progressive profile:** after capture, next screen asks for first name + optional referral code (2 fields, still light).
3. **On submit:** create `waitlist` row, generate `referral_code`, compute queue `position`, return both.
4. **Referral loop (the growth engine):** "You're #N. Bring a friend, move up." Share buttons: IG, Snap, TikTok, copy-link. Each verified referral bumps position.
5. **Shareable waitlist card:** a polaroid with a "VERIFIED (PENDING)" stamp + queue position + referral code, sized 9:16 for screenshot/share — the organic distribution artifact before the app even exists.
6. **Anti-bot on the waitlist (eat our own dogfood):** honeypot field + rate limiting + (phase 2) phone OTP to confirm a real number. The waitlist itself is bot-resistant — on-brand proof of the concept.
7. **Drip invites:** release invites in batches by position; scarcity + queue movement drives shares.

## Architecture (new stack — not bound to the starter)
The starter (`server/index.js` Express + SQLite, `client/src/App.jsx` single component, plain `styles.css`) is a scaffold. We re-architect on the `brand-and-architecture-plan` branch.

```mermaid
flowchart LR
    subgraph client [Next.js 14 App Router - TS - Tailwind - Framer Motion]
        marketing[Marketing: landing, waitlist, referral]
        app[App: profile, matches, messages, verify]
    end
    subgraph edge [Vercel Route Handlers /api]
        signup[signup + waitlist]
        verify[verification orchestration]
        match[match + message]
        botscreen[bot screening]
    end
    subgraph supa [Supabase]
        auth[Auth: phone/email OTP]
        pg[(Postgres)]
        storage[Storage: selfies, photos]
        fns[Edge Functions: review queue]
    end
    client --> edge --> supa
    supa --> edge
    analytics[PostHog] -.-> client
```

- **Frontend:** Next.js 14 (App Router) + TypeScript + Tailwind + Framer Motion. SSR/SSG for SEO landing; deploy Vercel.
- **Backend:** Next.js Route Handlers for MVP API; Supabase for Auth (phone/email OTP, magic links), Postgres, Storage, Edge Functions.
- **Verification:** selfie-with-liveness → Supabase Storage → review queue (manual for MVP via Edge Function + admin) + optional third-party liveness (Persona/Metamap) later. Bot screening: heuristics on bio/photos + optional LLM check.
- **Analytics:** PostHog for signup funnel, conversion, feature flags, session replay.

## Data Model (Postgres via Supabase)
- `users` (id, email, phone, created_at, verified_at, verification_level)
- `profiles` (user_id, name, age, city, bio, gender, preferences, photos[])
- `verifications` (user_id, type, status, selfie_url, liveness_result, reviewed_by, reviewed_at)
- `matches` (user_a, user_b, created_at, status)
- `likes` (from_user, to_user, created_at)
- `messages` (match_id, from_user, body, created_at)
- `bot_signals` (user_id, signal_type, score, created_at)
- `waitlist` (email, phone, referral_code, referred_by, position, created_at)

## Signup / GTM (get signups quick)
```mermaid
flowchart LR
    A[Landing: Done matching with bots?] --> B[Email/phone waitlist capture]
    B --> C[Referral: move up the queue]
    C --> D[Drip invites - scarcity]
    D --> E[Verify - selfie liveness]
    E --> F[Shareable verified polaroid card]
    F --> G[Organic IG/TikTok/Snap posts]
    G --> A
```

1. Landing: polaroid photo-strip hero + "Done matching with bots?" + single-field waitlist capture.
2. Referral loop: refer friends to move up the queue (Robinhood/Clubhouse model).
3. Shareable "verified" polaroid card posted to IG/TikTok/Snap — organic distribution.
4. TikTok/Reels: photo-booth IRL activations + "we verified them" content.
5. Seed verified creators + campus communities so first profiles are high-quality and real.
6. "No bots" as the ad wedge vs Tinder/Hinge.
7. Waitlist → drip invites to keep demand/quality high; scarcity drives shares.

## Proposed Repo Layout (on the branch)
```
Fade/
  app/
    (marketing)/page.tsx        # landing + waitlist
    (marketing)/waitlist/...
    (app)/profile/ (app)/matches/ (app)/messages/ (app)/verify/
    api/{signup,waitlist,verify,matches,messages}/route.ts
  components/
    Polaroid.tsx PhotoStrip.tsx Stamp.tsx VerifiedSeal.tsx MarkerCaption.tsx PaperBackground.tsx BoothTimestamp.tsx
  lib/{supabase,verification,botscreen,referral}.ts
  styles/ globals.css + tokens
  public/ textures (paper grain), fonts
  supabase/ migrations, schema.sql, edge-functions/
```
- Replace `server/` and `client/` (keep for reference until new app builds green).
- `README.md` rewritten for the new stack + deploy.

## Implementation Todos
1. Re-scaffold to Next.js 14 + TS + Tailwind on the branch; wire `next/font` (Anton, Caveat, Space Mono, Inter).
2. Set up Supabase project: auth (phone/email OTP), Postgres schema + migrations, storage buckets.
3. Build design system: color tokens, paper texture, `Polaroid`, `PhotoStrip`, `Stamp`, `VerifiedSeal`, `MarkerCaption`, motion presets.
4. Build landing page (8 sections above, pain-point copy) + single-field waitlist capture + referral (generate code, track position) + shareable 9:16 waitlist polaroid card + honeypot/rate-limit anti-bot.
5. Build verification flow: selfie capture → Supabase Storage → review queue (admin) → "developing photo" state → verified seal.
6. Build profile + matches (photo-booth strip) + messaging MVP (verified-only visibility).
7. Wire PostHog: signup funnel, waitlist→verified conversion, feature flags, session replay; build shareable verified polaroid card.
8. Seed content + launch waitlist: creator/campus seeding, TikTok photo-booth content, "no bots" ad wedge.

---

# Roadmap — Landing Page Iteration & Traffic

The landing page is live and converts, but it is currently **flying blind**: there is no analytics, so we cannot tell how many people hit the page, where they drop, or which traffic source converts. Everything below is ordered so measurement lands before optimization — otherwise we are guessing at copy changes with no feedback loop.

## Phase 0 — Fix the share preview (do this first)

The growth model is referral links pasted into iMessage, IG, and TikTok. The page currently ships `og:title`, `og:description`, and a Twitter card, but **no `og:image` or `twitter:image`**. Every shared referral link renders as a plain text preview.

This is the highest-ROI item on the list: it is a handful of lines, it multiplies the effect of the referral loop we already built, and every share until it is fixed converts worse than it should.

- [ ] Add a `opengraph-image.tsx` route so shares render a polaroid card
- [ ] Generate a per-referrer OG image showing their position and code (Next's `ImageResponse` makes this dynamic)
- [ ] Verify with the Facebook, X, and iMessage preview debuggers
- [ ] Add `app/robots.ts` and `app/sitemap.ts` (both currently 404)
- [ ] Move off `fade-mu.vercel.app` to a real domain before earning any links

## Phase 1 — PostHog instrumentation

Install `posthog-js` behind an env var so local dev does not pollute production data. The goal is to answer one question: *of the people who land, how many sign up, and where do the rest go?*

**Funnel to build**

```
page view → form focus → submit attempt → signup success → share action → referred visit
```

**Events to capture**

| Event | Properties | Why |
| --- | --- | --- |
| `waitlist_form_focused` | `form_location` (hero / closing) | Which form does the work — the hero or the closing CTA? |
| `waitlist_submit_attempted` | `method` (email / phone) | Real read on whether the phone option earns its complexity |
| `waitlist_signup_succeeded` | `position`, `referred_by`, `method` | Conversion + attribution |
| `waitlist_signup_failed` | `reason` (duplicate / invalid / server) | Surfaces validation friction |
| `referral_link_copied` | `channel` (copy / post / tiktok / text) | Which share channel gets used |
| `referred_visit` | `ref_code` | Closes the referral loop end to end |

**Also worth turning on**

- **Session replay** — watch the first 50 signups. On a page this visual, replay will teach us more than the funnel numbers alone, especially where people stall on mobile.
- **Autocapture** for scroll depth, to learn whether anyone reaches the closing CTA or whether the hero is doing all the work.
- **Feature flags** to drive the A/B tests in Phase 2 rather than shipping copy changes blind.

**Definition of done:** a dashboard showing landing→signup conversion, split by traffic source and device, with the drop-off step visible.

## Phase 2 — Conversion experiments

Run these only once Phase 1 is reporting, one variable at a time, and let each reach significance before shipping the winner.

1. **Hero headline.** "Done matching with bots?" (question, current) vs. a flat declarative like "Half your matches aren't real." The pain section already outperforms the hero on specificity — worth testing whether that line should lead.
2. **Single form vs. two.** We ship both a hero and a closing form. Measure whether the closing one adds signups or just adds page weight.
3. **Email vs. phone default.** Phone is likely higher-intent but higher-friction. The data will settle it.
4. **Social proof.** The counter is hidden at low numbers, which is correct. Decide the threshold at which showing "N people in line" starts helping rather than hurting.
5. **Above-the-fold density on mobile.** The photo cluster competes with the form for the first screen.

## Phase 3 — SEO

### What the research actually says

Keyword research (Ubersuggest, US, Aug 2026) says **SEO is not the near-term acquisition channel**, and the roadmap should be honest about that:

| Keyword | Volume/mo | Difficulty | Read |
| --- | --- | --- | --- |
| `dating app without bots` | **0** | 4 | Nobody searches for our solution |
| `verified dating app` | 70 | 72 | Tiny and hard, CPC $7.08 |
| `dating app bots` | 90 | 29 | Small but winnable |
| `fake dating profiles` | 170 | 31 | Best problem-aware term, CPC $10.36 |
| `fake dating profiles pictures` | 170 | 36 | Mixed intent |
| `how to spot fake dating profiles` | 90 | 27 | Winnable, genuinely on-message |
| `dating apps` | 201,000 | 77 | Head term, unwinnable for years |
| `best dating apps` | 74,000 | 57 | The long-term prize |
| `better dating apps` | 49,500 | 52 | Commercial intent, realistic later |

Two conclusions:

**The category is solution-unaware.** Nobody types "bot free dating app" because they do not know it is a category. The pain gets expressed on TikTok and in group chats, not in a search box. So social and referral stay the growth engine, exactly as planned — SEO is a compounding side bet, not the main play.

**Avoid the `catfish` trap.** It shows 301,000 searches/mo and looks irresistible, but the SERP is fish species, fried catfish recipes, and the MTV show. The dating-relevant share is a rounding error. Do not build content against it.

### What to actually do

- [ ] **Own the small problem-aware cluster.** Three or four genuinely useful pages on spotting fake profiles and why bots flood dating apps. Combined it is only ~500 searches/mo, but the intent is exactly our pitch and difficulty is low enough to rank as a new domain.
- [ ] **Write for citation, not just ranking.** These are questions people now ask ChatGPT. Clear headings, direct answers, real statistics — the format that gets pulled into AI answers.
- [ ] **Publish original data.** Once the waitlist has volume, "we screened N signups and X% failed verification" is a genuinely linkable statistic. Original data is the only realistic path to authority in a category this crowded, and it doubles as press and social content.
- [ ] **Set up Search Console** on the real domain from day one.
- [ ] **Defer the head terms.** `best dating apps` is the destination, not the starting point. Revisit once the brand has traction and links.

**Expectation setting:** realistically a few hundred visits/month from search within two quarters. That is not the growth engine. It is the compounding floor under it, which is why it sits behind analytics and share previews on this list.
