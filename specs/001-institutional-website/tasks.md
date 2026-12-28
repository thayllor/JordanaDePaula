# Tasks: Institutional Website v1

**Input**: Design documents from `/specs/001-institutional-website/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: Playwright validation is included because the feature specification requires responsive, navigation, WhatsApp, accessibility, and route checks.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3, US4)
- Each task includes exact file paths

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Align the existing Vite/React project with the implementation plan and routing requirements.

- [x] T001 Add `react-router-dom` dependency in `package.json` and `package-lock.json`
- [x] T002 Update Vite base path to `/JordanaDePaula/` in `vite.config.ts`
- [x] T003 Update document metadata, Open Graph tags, and `lang="pt-BR"` in `index.html`
- [x] T004 [P] Remove stale Vite/React boilerplate references from `src/App.css` if unused

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Create shared data, constants, and utilities required by all user stories.

**CRITICAL**: No user story work should begin until this phase is complete.

- [x] T005 Create WhatsApp constants in `src/constants/contact.js`
- [x] T006 Create site-wide contact and business data in `src/data/site.js`
- [x] T007 Create professional profile content in `src/data/profile.js`
- [x] T008 Create differentiators content in `src/data/differentials.js`
- [x] T009 Update treatments data model with category, short description, long description, and images in `src/data/treatments.js`
- [x] T010 Update testimonial data to minimum contract fields and count in `src/data/reviews.js`
- [x] T011 Create anchor scrolling helper in `src/utils/scrollToSection.js`
- [x] T012 Wire React Router with basename `/JordanaDePaula/` in `src/main.jsx`
- [x] T013 Refactor `src/App.jsx` into homepage and privacy routes without changing section order

**Checkpoint**: Shared constants, content modules, router, and utility layer are ready.

---

## Phase 3: User Story 1 - Discover the Professional (Priority: P1) MVP

**Goal**: A visitor immediately understands who Dra. Jordana de Paula is, her oral surgery positioning, and why she is trustworthy.

**Independent Test**: Open homepage on mobile and desktop; within 10 seconds the visitor can identify name, specialty, photo, primary CTA, and CRO.

### Tests for User Story 1

- [x] T014 [P] [US1] Add Playwright discovery checks for hero, photo alt text, specialty, CTA, and CRO in `tests/e2e/institutional.spec.ts`

### Implementation for User Story 1

- [x] T015 [US1] Add `id="inicio"` and data-driven profile content to `src/components/Hero.jsx`
- [x] T016 [US1] Import `WHATSAPP_URL` in `src/components/Hero.jsx` and replace hardcoded WhatsApp URL
- [x] T017 [US1] Add data-driven biography, highlights, photo alt text, and CRO display in `src/components/About.jsx`
- [x] T018 [US1] Ensure semantic heading hierarchy for hero and about sections in `src/components/Hero.jsx` and `src/components/About.jsx`
- [x] T019 [US1] Adjust responsive hero/about styling in `src/index.css` so content fits at 320px, 768px, and 1280px

**Checkpoint**: User Story 1 is independently functional and testable.

---

## Phase 4: User Story 2 - Explore Treatments and Request Contact (Priority: P1)

**Goal**: A visitor can browse grouped treatments, open details, and contact WhatsApp through the official number.

**Independent Test**: Browse treatment groups, open any modal, read extended details, and verify all WhatsApp links use `https://wa.me/555397107655`.

### Tests for User Story 2

- [x] T020 [P] [US2] Add Playwright WhatsApp consistency checks for hero, contact, footer, floating button, and treatment modal in `tests/e2e/institutional.spec.ts`
- [x] T021 [P] [US2] Add Playwright treatment grouping and modal checks in `tests/e2e/institutional.spec.ts`

### Implementation for User Story 2

- [x] T022 [US2] Group treatments by `oral-surgery` and `general` in `src/components/Treatments.jsx`
- [x] T023 [US2] Render `shortDescription` in treatment cards and preserve images with descriptive alt text in `src/components/Treatments.jsx`
- [x] T024 [US2] Render `longDescription`, close controls, Escape handling, and official WhatsApp CTA in `src/components/TreatmentModal.jsx`
- [x] T025 [US2] Replace hardcoded WhatsApp URL and add accessible label/target attributes in `src/components/WhatsappButton.jsx`
- [x] T026 [US2] Replace hardcoded WhatsApp URL and display official number in `src/components/Contact.jsx`
- [x] T027 [US2] Update treatment grid and modal responsive styles in `src/index.css`

**Checkpoint**: User Stories 1 and 2 both work independently.

---

## Phase 5: User Story 3 - Build Trust Through Social Proof (Priority: P2)

**Goal**: A hesitant visitor can read testimonials and differentiators that reinforce trust.

**Independent Test**: Navigate testimonials with click and keyboard controls and verify at least four differentiators are visible.

### Tests for User Story 3

- [x] T028 [P] [US3] Add Playwright testimonial carousel and keyboard navigation checks in `tests/e2e/institutional.spec.ts`
- [x] T029 [P] [US3] Add Playwright differentiators count/readability check in `tests/e2e/institutional.spec.ts`

### Implementation for User Story 3

- [x] T030 [US3] Refactor `src/components/Reviews.jsx` to consume `reviews`, show one active testimonial, and expose previous/next controls
- [x] T031 [US3] Add keyboard-accessible carousel behavior in `src/components/Reviews.jsx`
- [x] T032 [US3] Refactor `src/components/Differentials.jsx` to consume `differentials` from `src/data/differentials.js`
- [x] T033 [US3] Update carousel, focus, and differentiator styles in `src/index.css`

**Checkpoint**: Trust-building content is independently functional and accessible.

---

## Phase 6: User Story 4 - Find Practical Information and Legal Transparency (Priority: P2)

**Goal**: A visitor can find contact details, hours, social links, CRO, and LGPD privacy information.

**Independent Test**: Footer shows WhatsApp, email, hours, social links, CRO, and a functional `/privacidade` route.

### Tests for User Story 4

- [x] T034 [P] [US4] Add Playwright section navigation checks for desktop and mobile in `tests/e2e/institutional.spec.ts`
- [x] T035 [P] [US4] Add Playwright footer and privacy route checks in `tests/e2e/institutional.spec.ts`

### Implementation for User Story 4

- [x] T036 [US4] Implement desktop anchor navigation and logo scroll in `src/components/Navbar.jsx`
- [x] T037 [US4] Implement mobile hamburger menu with `aria-expanded` in `src/components/Navbar.jsx`
- [x] T038 [US4] Refactor `src/components/Footer.jsx` to consume `siteConfig`, show CRO, hours, WhatsApp, email, social links, and privacy link
- [x] T039 [US4] Create LGPD privacy page in `src/components/PrivacyPolicy.jsx`
- [x] T040 [US4] Add route link back to homepage from `src/components/PrivacyPolicy.jsx`
- [x] T041 [US4] Update navbar, footer, and privacy page responsive styles in `src/index.css`

**Checkpoint**: Practical information and legal transparency are complete.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Validate the feature end-to-end and remove remaining inconsistencies.

- [x] T042 [P] Search and remove all occurrences of legacy WhatsApp number `5553999999999` in `src/`
- [x] T043 [P] Verify no default Vite branding remains in `src/`, `public/`, or `index.html`
- [x] T044 Run `npm run build` and fix any production build errors
- [x] T045 Run `npx playwright test` and fix failing scenarios
- [x] T046 Validate quickstart scenarios manually or through Playwright using `specs/001-institutional-website/quickstart.md`
- [x] T047 Update `README.md` with project-specific setup and validation commands
- [ ] T048 Review encoding artifacts in feature docs and source copy where user-facing text appears

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies
- **Foundational (Phase 2)**: Depends on Setup completion and blocks all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational; MVP story
- **User Story 2 (Phase 4)**: Depends on Foundational; can run after or alongside US1 but shares WhatsApp constants
- **User Story 3 (Phase 5)**: Depends on Foundational; independent trust content
- **User Story 4 (Phase 6)**: Depends on Foundational; router from Phase 2 required
- **Polish (Phase 7)**: Depends on selected stories being complete

### User Story Dependencies

- **US1 (P1)**: No dependency on other user stories
- **US2 (P1)**: Uses shared WhatsApp constants and treatment data; no dependency on US1 UI
- **US3 (P2)**: Uses shared review and differentiator data; no dependency on US1/US2
- **US4 (P2)**: Uses router and siteConfig; no dependency on US3

### Parallel Opportunities

- T004 can run in parallel with metadata/config work
- T005-T011 touch different shared files and can run in parallel before router integration
- Test authoring tasks T014, T020, T021, T028, T029, T034, T035 can be parallelized by story
- Component tasks in US1-US4 can be parallelized when they do not touch the same file
- Polish checks T042 and T043 can run in parallel

---

## Implementation Strategy

### MVP First

1. Complete Phase 1 and Phase 2
2. Complete US1 and US2
3. Run `npm run build`
4. Validate WhatsApp, hero/about, and treatment modal scenarios

### Incremental Delivery

1. Shared foundation
2. US1 professional discovery
3. US2 treatments and WhatsApp conversion
4. US3 testimonials and differentiators
5. US4 navigation, footer, and privacy policy
6. Polish and full quickstart validation

### Notes

- Keep content changes in `src/data/*.js` whenever possible.
- Keep WhatsApp links centralized through `src/constants/contact.js`.
- Avoid adding authentication, scheduling, dashboards, CMS, analytics, or cookie banners in v1.
- Commit after each phase or logical group if using git checkpoints.
