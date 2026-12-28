# Data Model: Institutional Website v1

**Feature**: 001-institutional-website  
**Date**: 2026-06-30  
**Storage**: Static JavaScript modules (`src/data/`)

This feature has no database. Content entities are plain objects exported from data modules.
Validation is enforced by convention and E2E tests.

---

## SiteConfig

Site-wide contact and business information. Single source of truth for footer and contact
section.

| Field | Type | Required | Validation / Notes |
|-------|------|----------|-------------------|
| whatsappDisplay | string | yes | Human-readable: `+55 53 9710-7655` |
| whatsappUrl | string | yes | Must be `https://wa.me/555397107655` |
| email | string | yes | Valid email format; placeholder OK for v1 |
| cro | string | yes | Must be `CRO RS 33647` |
| instagramUrl | string | no | Full URL; placeholder `#` until client provides |
| address | string | no | Optional for v1; omit if unavailable |

**Source file**: `src/data/site.js`

---

## BusinessHours

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| label | string | yes | e.g., `Segunda à Sexta` |
| hours | string | yes | e.g., `08:00 às 18:00` |

**Relationship**: Array on `SiteConfig.businessHours` (min 1 entry)

---

## ProfessionalProfile

| Field | Type | Required | Validation / Notes |
|-------|------|----------|-------------------|
| name | string | yes | `Dra. Jordana de Paula` |
| title | string | yes | Primary specialty line (oral surgery focus) |
| tagline | string | yes | Hero subtitle/message |
| biography | string | yes | Placeholder lorem acceptable (FR-017) |
| photo | string | yes | Import path or public URL |
| highlights | Highlight[] | yes | Min 1; typically 3 stats |

**Source file**: `src/data/profile.js`

### Highlight

| Field | Type | Required |
|-------|------|----------|
| value | string | yes |
| label | string | yes |

---

## Treatment

| Field | Type | Required | Validation / Notes |
|-------|------|----------|-------------------|
| id | number | yes | Unique within collection |
| title | string | yes | Real procedure name |
| category | enum | yes | `"oral-surgery"` \| `"general"` |
| shortDescription | string | yes | Card summary; placeholder OK |
| longDescription | string | yes | Modal body; placeholder OK |
| image | string | yes | Path under `public/` |

**Source file**: `src/data/treatments.js`

**Seed data (v1 placeholders)**:

| id | title | category |
|----|-------|----------|
| 1 | Implantes | oral-surgery |
| 2 | Exodontias | oral-surgery |
| 3 | Remoção de sisos | oral-surgery |
| 4 | Enxertos | oral-surgery |
| 5 | Clareamento | general |
| 6 | Ortodontia | general |

---

## Testimonial

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| id | number | yes | Unique |
| name | string | yes | Placeholder name OK |
| text | string | yes | Placeholder quote OK |

**Source file**: `src/data/reviews.js`  
**Minimum count**: 3 (FR-005)

---

## Differentiator

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| id | number | yes | Unique |
| title | string | yes | — |
| description | string | no | Placeholder OK |

**Source file**: `src/data/differentials.js`  
**Minimum count**: 4 (matches current grid)

---

## PrivacyPolicy

Static legal content page (not a data module entity in v1 — content may live inline in
`PrivacyPolicy.jsx` or `src/data/privacy.js`).

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| lastUpdated | string (ISO date) | yes | Display on page |
| sections | PolicySection[] | yes | Min: data collection, purpose, rights, contact |

### PolicySection

| Field | Type | Required |
|-------|------|----------|
| title | string | yes |
| body | string | yes |

---

## Entity Relationships

```text
SiteConfig
├── businessHours[] → BusinessHours
└── (referenced by Footer, Contact, WhatsappButton, TreatmentModal)

ProfessionalProfile
└── highlights[] → Highlight
    (used by Hero, About)

Treatment[] → filtered by category in Treatments component
Testimonial[] → Reviews carousel
Differentiator[] → Differentials grid
```

---

## State Transitions (UI-only)

### TreatmentModal

| State | Trigger | Result |
|-------|---------|--------|
| closed | initial | No modal rendered |
| open | user clicks "Saiba Mais" on card | Modal shows `Treatment.longDescription` |
| closed | user clicks overlay, close button, or Escape | Modal unmounts |

### Reviews Carousel

| State | Trigger | Result |
|-------|---------|--------|
| index N | initial / navigation | Display `testimonials[N]` |
| index N±1 | prev/next button or keyboard | Wrap around array bounds |

### Mobile Navigation

| State | Trigger | Result |
|-------|---------|--------|
| closed | initial / after section select | Menu hidden |
| open | hamburger click | Menu visible, focus trapped optionally |

---

## Content Replacement Workflow (FR-017)

Client updates require editing only `src/data/*.js` files (and optionally `PrivacyPolicy`
content). No component structure changes expected for copy updates.
