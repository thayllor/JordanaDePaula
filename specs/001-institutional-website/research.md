# Research: Institutional Website v1

**Feature**: 001-institutional-website  
**Date**: 2026-06-30

## 1. Routing Strategy for Privacy Policy

**Decision**: Add `react-router-dom` with `BrowserRouter` using `basename` matching Vite
`base` (`/JordanaDePaula/`). Two routes: `/` (homepage SPA) and `/privacidade` (LGPD page).

**Rationale**: Spec requires a privacy policy *page* linked from footer (FR-014). A dedicated
route is clearer for users and bookmarking than an in-page modal or hash-only section. A
router also aligns with constitution scalability for future patient portal routes.

**Alternatives considered**:

| Alternative | Rejected because |
|-------------|------------------|
| Static `public/privacidade.html` | Breaks React layout consistency; duplicate header/footer styling |
| Hash route `#privacidade` | Poor SEO/shareability; less conventional for legal pages |
| Modal overlay | Not a true "page"; harder to link from footer and satisfy FR-014 |

## 2. Content Architecture

**Decision**: Centralize site-wide config in `src/data/site.js`; split domain entities into
`profile.js`, `treatments.js`, `reviews.js`, `differentials.js`. Single WhatsApp constant
in `src/constants/contact.js`.

**Rationale**: FR-017 requires placeholder content replaceable without layout changes.
Centralized data modules match constitution separation-of-concerns and maintainability.
Fixes current inconsistency where WhatsApp numbers differ across components.

**Alternatives considered**:

| Alternative | Rejected because |
|-------------|------------------|
| JSON files in `public/` | No type hints; harder to import grouped data in components |
| Inline copy in components | Violates maintainability; client updates require component edits |
| Headless CMS | Out of scope for v1; adds backend complexity |

## 3. Treatment Grouping

**Decision**: Add `category: "oral-surgery" | "general"` field to each treatment. Render two
subsections in Treatments component with oral surgery listed first.

**Rationale**: Spec Q1=B requires oral surgery primary with general treatments secondary.
Category field supports future filtering without schema changes.

**Alternatives considered**:

| Alternative | Rejected because |
|-------------|------------------|
| Separate arrays in two files | Duplicates import logic; harder to keep modal working |
| Visual-only ordering | Doesn't encode business rule explicitly |

## 4. Section Navigation

**Decision**: Assign stable section IDs (`#inicio`, `#sobre`, `#tratamentos`, `#avaliacoes`,
`#contato`). Implement `scrollToSection(id)` utility; navbar uses buttons calling this
utility. Mobile menu closes on selection.

**Rationale**: FR-008 requires section jumping on desktop and mobile. Current navbar buttons
have no behavior. Native `scrollIntoView({ behavior: "smooth" })` avoids extra dependencies.

**Alternatives considered**:

| Alternative | Rejected because |
|-------------|------------------|
| react-scroll library | Unnecessary dependency for 5 anchor links |
| `<a href="#section">` only | Works but mobile menu close logic still needed |

## 5. SEO and Social Metadata

**Decision**: Update `index.html` with `lang="pt-BR"`, descriptive `<title>`, `<meta name="description">`, and Open Graph tags (`og:title`, `og:description`, `og:image`, `og:locale`).

**Rationale**: FR-013 requires search/social metadata. Static tags in `index.html` suffice for
v1 single-page app; no SSR needed.

**Alternatives considered**:

| Alternative | Rejected because |
|-------------|------------------|
| react-helmet-async | Adds dependency; overkill for two routes in v1 |
| SSR/SSG migration | Violates simplicity principle for current scope |

## 6. Cookie Consent (Deferred)

**Decision**: Do not implement cookie banner in v1. Document in privacy policy that analytics
cookies will require consent if added. Add `CookieConsent` component stub pattern in
research only — implement when analytics is introduced.

**Rationale**: Spec assumption: analytics not required at launch. FR-014 triggers cookie
consent only *if* analytics is added.

**Alternatives considered**:

| Alternative | Rejected because |
|-------------|------------------|
| Ship cookie banner now | No cookies set yet; unnecessary UX friction |
| Ignore FR-014 cookie clause | Would fail compliance if analytics added without follow-up |

## 7. Testing Approach

**Decision**: Playwright E2E tests covering WhatsApp link consistency, section navigation,
privacy policy route, CRO visibility, and responsive smoke at 320px/768px.

**Rationale**: Playwright already in project dependencies and CI workflow. Validates SC-001,
SC-002, SC-007 without unit-test overhead for static content.

**Alternatives considered**:

| Alternative | Rejected because |
|-------------|------------------|
| Manual-only QA | Not repeatable; misses WhatsApp inconsistency regression |
| Vitest component tests | Lower ROI for mostly static presentation components |

## 8. Deployment Context

**Decision**: Maintain Vite `base: "/JordanaDePaula/"` for GitHub Pages. Router basename
must match. Asset paths for images remain in `public/`.

**Rationale**: Existing vite.config.ts already configured for GitHub Pages deployment.

**Alternatives considered**:

| Alternative | Rejected because |
|-------------|------------------|
| Root domain deploy now | Out of scope; would require config change without user request |

## Resolved Unknowns

All Technical Context items resolved. No remaining NEEDS CLARIFICATION markers.
