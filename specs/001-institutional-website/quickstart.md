# Quickstart: Institutional Website v1

**Feature**: 001-institutional-website  
**Date**: 2026-06-30

Validation guide for proving the feature meets spec success criteria. See
[data-model.md](./data-model.md) for entity definitions and [contracts/](./contracts/) for
behavioral contracts.

## Prerequisites

- Node.js 18+ installed
- Dependencies installed: `npm install`
- Feature branch or working tree with implementation changes applied

## Commands

| Action | Command |
|--------|---------|
| Dev server | `npm run dev` |
| Production build | `npm run build` |
| Preview build | `npm run preview` |
| E2E tests | `npx playwright test` |

Dev server default: `http://localhost:5173/JordanaDePaula/` (respect Vite `base` path).

---

## Scenario 1: Professional Discovery (SC-005, US1)

**Goal**: Visitor identifies oral surgery specialty and sees CRO within 10 seconds.

1. Run `npm run dev` and open the homepage.
2. Verify hero shows "Dra. Jordana de Paula" and oral surgery positioning.
3. Scroll to About section (`#sobre`).
4. Confirm CRO RS 33647 is visible.

**Expected**: Name, specialty, photo, and CRO displayed. No placeholder "coming soon" blocks.

---

## Scenario 2: WhatsApp Consistency (SC-001, FR-007)

**Goal**: Every WhatsApp entry point uses +55 53 9710-7655.

1. Open homepage.
2. Inspect href on: Hero CTA, Contact button, floating WhatsApp button, Treatment modal
   "Agendar" link (open any treatment first).
3. Confirm all hrefs equal `https://wa.me/555397107655`.

**Expected**: 100% match. No `5553999999999` or other numbers remain.

---

## Scenario 3: Treatment Groups (FR-003, US2)

**Goal**: Oral surgery treatments appear before general treatments.

1. Navigate to `#tratamentos`.
2. Verify oral surgery group (Implantes, Exodontias, Remoção de sisos, Enxertos) appears
   above general group (Clareamento, Ortodontia).
3. Click "Saiba Mais" on any card — modal opens with extended description and WhatsApp CTA.

**Expected**: Grouped layout, functional modal, placeholder descriptions readable on mobile.

---

## Scenario 4: Section Navigation (SC-002, FR-008)

**Goal**: Reach any section within 2 clicks from anywhere.

1. On desktop: click each navbar item — page scrolls to matching section.
2. On mobile (375px viewport): open hamburger menu, tap each item — menu closes and scrolls.
3. Verify section IDs: `#sobre`, `#tratamentos`, `#avaliacoes`, `#contato`.

**Expected**: Smooth scroll, no horizontal overflow, all sections reachable.

---

## Scenario 5: Trust Content (US3)

**Goal**: Testimonials and differentiators build confidence.

1. Navigate to `#avaliacoes`.
2. Cycle through at least 3 testimonials using carousel controls.
3. Review Differentials section — at least 4 value cards visible.

**Expected**: Carousel works via click and keyboard; text readable at 320px width.

---

## Scenario 6: Legal & Footer (SC-007, FR-014)

**Goal**: Privacy policy and CRO accessible from footer.

1. Scroll to footer.
2. Confirm CRO RS 33647, business hours, WhatsApp, email, social links present.
3. Click privacy policy link → navigates to `/privacidade`.
4. Verify LGPD policy content displays in pt-BR with back/home navigation.

**Expected**: Privacy route works with router basename; footer CRO matches about section.

---

## Scenario 7: Responsive Layout (SC-003)

**Goal**: No broken layout at key breakpoints.

1. Run `npx playwright test` (includes viewport checks) OR manually resize to:
   - 320px (mobile)
   - 768px (tablet)
   - 1280px (desktop)
2. Confirm no horizontal scrollbar on homepage.
3. Confirm floating WhatsApp button does not cover primary CTAs.

**Expected**: Layout intact at all three widths.

---

## Scenario 8: SEO Metadata (FR-013)

**Goal**: Page metadata appropriate for search and social sharing.

1. View page source of `index.html` (or built output).
2. Confirm `lang="pt-BR"`, descriptive `<title>`, meta description, and Open Graph tags.

**Expected**: No default "jordana-site" or `lang="en"` remaining.

---

## Scenario 9: Production Build

**Goal**: Site deploys as static assets.

1. Run `npm run build`.
2. Run `npm run preview`.
3. Repeat Scenarios 2 and 6 against preview URL.

**Expected**: Build succeeds with no errors; routes and assets resolve under `/JordanaDePaula/`.

---

## Accessibility Smoke Check (SC-004)

Manual or Playwright-assisted:

- [ ] All meaningful images have non-empty `alt` text
- [ ] Tab order reaches navbar, carousel controls, modal close, WhatsApp links
- [ ] Focus indicator visible on interactive elements
- [ ] Heading hierarchy: one h1, logical h2/h3 nesting per section

---

## Out of Scope Verification

Confirm the following are **not** present in v1:

- Login/signup forms
- Appointment booking UI
- Patient dashboard
- CMS admin interface
- Cookie consent banner (unless analytics added)

---

## Troubleshooting

| Issue | Check |
|-------|-------|
| Blank page on GitHub Pages | Vite `base` and router `basename` both `/JordanaDePaula/` |
| WhatsApp opens wrong number | `src/constants/contact.js` imported everywhere |
| Privacy route 404 on refresh | GitHub Pages SPA fallback or `404.html` redirect configured |
| Fonts not loading | Font paths in `index.css` match deployed asset paths |
