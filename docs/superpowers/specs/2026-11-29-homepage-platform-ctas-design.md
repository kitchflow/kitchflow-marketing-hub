# Homepage platform CTAs + dual-device product visuals

**Date:** 2026-11-29  
**Status:** Approved — implemented on homepage  
**Scope:** Marketing homepage (hero, screenshots section, bottom download CTA). Feature pages and blog CTAs out of scope unless they reuse the same CTA component.

---

## Problem

KitchFlow is one product on two platforms (iPhone + dashboard in the browser). The homepage currently frames it as:

- primary: download the iOS app
- secondary: try demo

Screenshots are a horizontal strip of plain phone mockups only. That underplays the dashboard experience and makes “Open dashboard” feel disconnected from what visitors see.

Demo must stay easy to reach: it is an open, no-profile walkthrough so curious visitors do not create accounts and fill the database.

---

## Goals

1. Present iPhone and dashboard as **equal platforms** of the same product.
2. Keep a clear **try without signing up** path (demo).
3. Never use the word “web” in visitor-facing copy for the browser product.
4. Show **mobile and desktop screens together in a composed visual**, not dumped as loose screenshots.
5. Preserve existing brand language and layout system; evolve, don’t reinvent.

---

## Non-goals

- Changing App Store / dashboard product behavior
- Building a new signup funnel on the marketing site
- Replacing all feature-page screenshots in this pass (optional follow-up)
- Generating final marketing art assets in this doc (implementation may start with existing captures framed better, then swap assets)

---

## Decisions (locked)

| Topic | Decision |
|--------|----------|
| Product model | Same experience on iPhone and dashboard |
| Platform naming | **Download for iPhone** + **Open dashboard** (short label **Dashboard** OK in tight UI) |
| Forbidden label | Do not say “web” / “web app” to visitors |
| Demo role | No-account product tour; protect DB from tire-kickers |
| CTA weight | Demo = primary explore; iPhone + Dashboard = equal platform pair |
| Visuals | Phone + desktop compositions per featured flow |

---

## CTA information architecture

### Hero (recommended order)

1. **Try without signing up** → `DASHBOARD_DEMO_URL`  
   - Primary button (strongest visual weight)  
   - Purpose: explore the real flow with no profile  

2. Equal secondary pair (same visual weight as each other, slightly quieter than demo):  
   - **Download for iPhone** → App Store  
   - **Open dashboard** → real dashboard (account path)

### Bottom CTA section

Mirror hero labels and destinations. Retitle away from “Download KitchFlow today” if that implies iOS-only (e.g. “Run your kitchen on iPhone or dashboard”).

### Copy rules

- One product story, then platforms.
- Demo copy emphasizes **no account / no signup**.
- Dashboard copy is for people ready to use the real product in the browser.
- iPhone copy is for App Store install.

### URLs

| Action | Destination |
|--------|-------------|
| Try without signing up | `https://dashboard.kitchflowapp.com/demo` (existing `DASHBOARD_DEMO_URL`) |
| Open dashboard | `https://dashboard.kitchflowapp.com` (existing `DASHBOARD_URL`) |
| Download for iPhone | existing `APP_STORE_URL` |

---

## Screens / product visuals

### Principle

Do **not** place raw screenshots or a phone-only carousel as the main product proof.

Each featured flow should read as **one composition**: the same kitchen ops surface on phone and on desktop, framed so both platforms feel first-class.

### Composition pattern (per flow)

For each of inventory, schedule, waste, shopping (and hero home if updated):

- **Desktop frame:** browser/dashboard chrome (subtle window or bezel), showing the wide layout  
- **Phone frame:** device bezel with the matching mobile screen  
- **Relationship:** phone overlaps or sits beside the desktop frame (one visual group, not two unrelated cards)  
- **Motion (optional, 1–2 intentional):** slight stagger on scroll reveal; avoid noisy parallax  
- **Labels:** short flow name only (Inventory, Schedule, …) — no “web” / “mobile app” jargon overload; optional tiny “iPhone” / “Dashboard” captions if needed for clarity  

### Section layout options

**Preferred:** horizontal or stacked **feature stages** — one composition per flow (inventory → schedule → waste → shopping), each with phone+desktop together.

**Avoid:** four identical phone mockups in a scrolling strip as the only proof.

**Hero:** prefer one strong dual-device composition (home or inventory) instead of a lone phone, if assets allow.

### Asset requirements

- Source captures for **both** viewport classes per flow (or regenerate from the live demo/dashboard).  
- Consistent light mode / brand chrome across pairs.  
- Soft device frames that match current KitchFlow UI (existing phone mockup can evolve; add a desktop/browser mockup component).  
- Lazy-load below-fold compositions.

### Accessibility

- Meaningful `alt` text describing the flow and platform (“KitchFlow inventory on dashboard and iPhone”).  
- Don’t rely on hover-only captions.  
- Keep CTA targets ≥ 44px and keyboard-focusable.

---

## i18n

Add/update EN, FR, AR strings for:

- hero primary (try without signing up)
- hero / footer platform CTAs (iPhone, Open dashboard)
- screens section title/supporting line that mentions both platforms
- download section title/subtitle (not iOS-only)

RTL: equal button pair should flip order naturally with existing `rtl` layout; compositions should not break in Arabic.

---

## Implementation sketch (for later plan)

1. Extend `seo.ts` usage: hero secondary uses `DASHBOARD_URL` for Open dashboard; demo stays `DASHBOARD_DEMO_URL`.  
2. Refactor CTA clusters into a small shared component (hero + bottom) so labels stay consistent.  
3. Add `DesktopMockup` (or `ProductStage` composing phone + desktop).  
4. Rebuild `Screenshots` / hero media as dual-device stages.  
5. Update locales; run unslop pass on new copy.  
6. Swap in final framed assets when ready.

Skills for build: `ui-ux-pro-max` → `frontend-design` (+ `ckm-brand` if tone drifts) → screenshot framing (`app-store-screenshots` / `ckm-banner-design` as needed) → `unslop`.

---

## Success criteria

- Visitor can try the product **without creating an account** in one clear click.  
- iPhone and dashboard feel **equal**, labeled without “web.”  
- Screens section shows **composed phone + desktop** per flow, not a phone-only strip.  
- Existing brand tokens / layout system preserved.  
- EN / FR / AR updated.

---

## Open points (non-blocking)

- Exact final asset production (capture vs design frames) during implementation.  
- Whether feature landing pages reuse `ProductStage` in a follow-up.  
- Whether short caption “iPhone / Dashboard” appears under each composition or only in CTAs.

---

## Approval

Please review this spec. After approval, next step is an implementation plan (`writing-plans`), then UI work.
