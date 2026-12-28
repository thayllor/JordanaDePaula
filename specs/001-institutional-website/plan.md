# Implementation Plan: Institutional Website v1

**Branch**: `001-institutional-website` | **Date**: 2026-06-30 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-institutional-website/spec.md`

**Note**: This template is filled in by the `/speckit-plan` command.

## Summary

Deliver a premium single-page institutional website for Dra. Jordana de Paula (oral surgery
specialist) that presents the professional, showcases grouped treatments, builds trust via
testimonials and differentiators, and drives WhatsApp contact (+55 53 9710-7655). The site
extends the existing React + Vite prototype by centralizing content data, fixing navigation
and contact inconsistencies, adding LGPD privacy policy routing, and aligning all sections
with the finalized spec. Technical approach: static SPA with component-based architecture,
data-driven content modules, minimal routing for legal pages, and Playwright for validation.

## Technical Context

**Language/Version**: JavaScript (JSX/ES modules), React 19.1

**Primary Dependencies**: Vite 8, React DOM 19, react-icons 5, react-router-dom 7 (to add for `/privacidade`)

**Storage**: Static content modules under `src/data/` (no database)

**Testing**: Playwright 1.61 (E2E smoke and accessibility checks)

**Target Platform**: Modern web browsers; static deploy to GitHub Pages (`base: /JordanaDePaula/`)

**Project Type**: Single-page web application (institutional)

**Performance Goals**: Primary readable content perceived within 3 seconds on mobile (SC-006); optimized images, lazy loading where appropriate

**Constraints**: pt-BR only; LGPD privacy page required; CRO RS 33647 visible; all WhatsApp links must use `wa.me/555397107655`; responsive 320px–1280px+; WCAG 2.1 Level A minimum

**Scale/Scope**: 1 homepage + 1 privacy policy route; ~10 React components; 6 content data files; placeholder copy acceptable for v1

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Verify alignment with `.specify/memory/constitution.md`:

- [x] **User First**: Anchor navigation, mobile menu, accessible carousel/modal, WhatsApp CTAs at every conversion point
- [x] **Simplicity**: Extend existing SPA; no backend, CMS, or auth; single router addition for privacy page only
- [x] **Scalability**: Centralized `src/data/` and reusable components support future auth/scheduling routes
- [x] **Consistency**: Preserve existing CSS variables, Yu Gothic typography, and component patterns
- [x] **Maintainability**: Content separated from presentation; single WhatsApp URL constant
- [x] **Architecture**: One component per section; shared layout primitives; data modules for static content
- [x] **Design**: Existing visual identity remains primary reference; premium, elegant, minimal animations
- [x] **Quality**: Responsive, accessible, performant static build; Playwright validation in quickstart
- [x] **Evolution**: Router and data layer extend cleanly for patient portal features later

*Post-design re-check (Phase 1): All gates pass. No Complexity Tracking entries required.*

## Project Structure

### Documentation (this feature)

```text
specs/001-institutional-website/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 UI/content contracts
└── tasks.md             # Phase 2 output (/speckit-tasks — not yet created)
```

### Source Code (repository root)

```text
index.html                      # SEO meta, lang=pt-BR
public/
├── favicon.svg
└── [treatment images]
src/
├── main.jsx                    # App bootstrap + router
├── App.jsx                     # Route layout
├── index.css                   # Global styles + design tokens
├── components/
│   ├── Navbar.jsx              # Section nav + mobile menu
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Treatments.jsx
│   ├── TreatmentModal.jsx
│   ├── Differentials.jsx
│   ├── Reviews.jsx
│   ├── Contact.jsx
│   ├── Footer.jsx
│   ├── WhatsappButton.jsx
│   └── PrivacyPolicy.jsx       # LGPD page (new)
├── data/
│   ├── site.js                 # Contact, CRO, hours, social (new)
│   ├── profile.js              # Professional bio + highlights (new)
│   ├── treatments.js           # Grouped treatments (update)
│   ├── reviews.js              # Testimonials (update)
│   └── differentials.js        # Value props (new)
├── constants/
│   └── contact.js              # WhatsApp URL constant (new)
└── utils/
    └── scrollToSection.js      # Nav anchor helper (new)
tests/
└── e2e/
    └── institutional.spec.ts   # Playwright scenarios (new)
```

**Structure Decision**: Single-project React SPA. Content lives in `src/data/`; shared
constants in `src/constants/`; one new route for privacy policy. Existing component files
are updated in place rather than reorganized, minimizing churn while meeting separation-of-
concerns requirements.

## Complexity Tracking

> No constitution violations requiring justification.

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| — | — | — |

## Phase 0 Output

See [research.md](./research.md) — all technical unknowns resolved.

## Phase 1 Output

- [data-model.md](./data-model.md) — content entity schemas
- [contracts/](./contracts/) — UI and data interface contracts
- [quickstart.md](./quickstart.md) — validation scenarios

## Implementation Notes

Key gaps in the current prototype to address during `/speckit-implement`:

1. Unify WhatsApp number to `+55 53 9710-7655` everywhere
2. Wire navbar buttons to section anchors (`#sobre`, `#tratamentos`, etc.)
3. Add mobile hamburger menu
4. Group treatments (oral surgery vs general) with updated placeholder copy
5. Display CRO RS 33647 in about/footer
6. Add `/privacidade` route with LGPD policy content
7. Update `index.html` metadata and `lang="pt-BR"`
8. Centralize contact/social data in `src/data/site.js`
