# Feature Specification: Institutional Website v1

**Feature Branch**: `001-institutional-website`

**Created**: 2026-06-30

**Status**: Ready for planning

**Input**: User description: "I want to build the first version of a professional website for Dra. Jordana de Paula, a dentist specializing in oral surgery. The goal is to create a premium single-page website that presents the professional, showcases treatments, builds trust through testimonials, and encourages visitors to contact via WhatsApp. The project already has an established visual identity including logo and color palette. The initial version should focus only on the institutional website."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Discover the Professional (Priority: P1)

A prospective patient lands on the website (from search, social media, or referral) and
immediately understands who Dra. Jordana de Paula is, her specialty in oral surgery, and
why she is trustworthy — without needing to scroll extensively or leave the page.

**Why this priority**: First impressions determine whether visitors stay and convert to
contact. The hero and about sections are the foundation of credibility.

**Independent Test**: Open the homepage on mobile and desktop; within 10 seconds a new
visitor can state the professional's name, oral surgery specialty, and primary call-to-action.

**Acceptance Scenarios**:

1. **Given** a first-time visitor on any device, **When** the page loads, **Then** they
   see the professional's name, oral surgery positioning, a professional photo, and a
   prominent contact call-to-action above the fold.
2. **Given** a visitor reading the about section, **When** they review credentials and
   highlights, **Then** they find the CRO registration (CRO RS 33647), biography, and
   evidence of experience and patient-focused care.
3. **Given** a visitor using a screen reader, **When** navigating the hero and about
   sections, **Then** all images have descriptive alt text and headings follow a logical
   order.

---

### User Story 2 - Explore Treatments and Request Contact (Priority: P1)

A visitor wants to understand which treatments are offered — with oral surgery as the
primary focus and selected general treatments also visible — learn basic details about a
specific procedure, and initiate contact to schedule a consultation via WhatsApp.

**Why this priority**: Treatment discovery and WhatsApp conversion are the primary
business goals of the institutional site.

**Independent Test**: A visitor can browse grouped treatments, open a treatment detail
view, and reach WhatsApp without encountering broken links or inconsistent contact numbers.

**Acceptance Scenarios**:

1. **Given** a visitor on the treatments section, **When** they browse the treatment
   cards, **Then** oral surgery treatments are visually prioritized and each card shows a
   title, brief description, and visual representation.
2. **Given** a visitor interested in a specific treatment, **When** they request more
   details, **Then** they see expanded placeholder description text and a direct option
   to contact via WhatsApp.
3. **Given** a visitor clicking any WhatsApp contact point on the page, **When** the link
   opens, **Then** it uses the official number +55 53 9710-7655 across all entry points.
4. **Given** a visitor on mobile, **When** they tap the floating WhatsApp button, **Then**
   WhatsApp opens without obstructing essential page content.

---

### User Story 3 - Build Trust Through Social Proof (Priority: P2)

A hesitant visitor reads patient testimonials and practice differentiators to feel
confident before reaching out.

**Why this priority**: Social proof reduces anxiety for dental/oral surgery decisions
and supports conversion after initial interest.

**Independent Test**: A visitor can read at least three testimonials and identify key
practice differentiators without leaving the single page.

**Acceptance Scenarios**:

1. **Given** a visitor in the testimonials section, **When** they navigate reviews,
   **Then** they can read placeholder patient feedback with a display name and testimonial
   text (replaceable by the client post-launch).
2. **Given** a visitor reviewing differentiators, **When** they scan the section, **Then**
   they see clear, distinct value propositions that reinforce trust and quality.
3. **Given** a visitor using keyboard navigation on the testimonial carousel, **When**
   they move between reviews, **Then** controls are reachable and the active review is
   perceivable.

---

### User Story 4 - Find Practical Information and Legal Transparency (Priority: P2)

A visitor needs contact details, office hours, social links, and access to privacy
information to plan a visit or follow the practice online with confidence.

**Why this priority**: Practical information and legal transparency support conversion
and compliance for a Brazilian healthcare presence.

**Independent Test**: A visitor can locate office hours, WhatsApp contact, CRO number,
privacy policy link, and social media links from the footer or contact section.

**Acceptance Scenarios**:

1. **Given** a visitor scrolling to the contact or footer area, **When** they look for
   hours and contact options, **Then** they find WhatsApp (+55 53 9710-7655), email, social
   links, business hours, and CRO RS 33647.
2. **Given** a visitor looking for privacy information, **When** they check the footer,
   **Then** they find a link to a privacy policy page (LGPD).
3. **Given** a visitor using the navigation menu, **When** they select a section label,
   **Then** the page scrolls smoothly to the corresponding section.
4. **Given** a visitor on a small screen, **When** they open the navigation menu, **Then**
   all sections remain accessible without horizontal scrolling.

---

### Edge Cases

- What happens when JavaScript is disabled or fails? Core content (text, images with alt
  text, WhatsApp links as standard anchors) MUST remain accessible.
- How does the site handle very long treatment descriptions in detail views? Content MUST
  remain readable without breaking layout on mobile.
- What happens when a visitor uses an invalid or outdated WhatsApp number? All contact
  points MUST use +55 53 9710-7655 exclusively.
- How does the site behave on slow connections? Images SHOULD load progressively without
  blocking readable text content.
- What happens when testimonial text is very short or very long? Carousel layout MUST
  remain usable and readable in both cases.
- What happens if analytics is enabled later? A cookie consent notice MUST be shown before
  non-essential tracking cookies are set.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Site MUST be a single-page institutional experience with anchored sections
  for about, treatments, testimonials, and contact.
- **FR-002**: Site MUST present Dra. Jordana de Paula with name, professional photo, and
  oral surgery as the primary specialty positioning, with selected general treatments
  also represented.
- **FR-003**: Site MUST showcase treatments in two groups: (1) oral surgery primary —
  e.g., Implantes, Exodontias, Remoção de sisos, Enxertos; (2) general treatments —
  e.g., Clareamento, Ortodontia. Titles MAY use real procedure names; descriptions MAY
  use placeholder (lorem-style) text until the client provides final copy.
- **FR-004**: Each treatment MUST display a title, summary description, and visual;
  visitors MUST be able to view expanded details before contacting.
- **FR-005**: Site MUST display at least 3 patient testimonials in a browsable format
  using placeholder names and text until the client provides approved real quotes.
- **FR-006**: Site MUST include a differentiators section highlighting practice value
  propositions (placeholder copy acceptable for v1).
- **FR-007**: Site MUST provide multiple WhatsApp contact entry points (hero, treatment
  detail, contact section, floating button) all linking to +55 53 9710-7655
  (`https://wa.me/555397107655`).
- **FR-008**: Navigation MUST allow visitors to jump to all major sections on desktop and
  mobile.
- **FR-009**: Footer MUST include business hours, email, WhatsApp, social media links, and
  professional registration CRO RS 33647.
- **FR-010**: Site MUST use the established visual identity (logo, color palette, typography)
  consistently across all sections.
- **FR-011**: Site MUST be fully usable on mobile, tablet, and desktop screen sizes.
- **FR-012**: Site MUST meet basic accessibility expectations: semantic structure, keyboard
  navigability, sufficient color contrast, and descriptive alt text for meaningful images.
- **FR-013**: Site MUST display page metadata (title, description) appropriate for search
  and social sharing.
- **FR-014**: Site MUST include a privacy policy page (LGPD) linked from the footer and
  display CRO RS 33647 in the footer or about section. If analytics is added, a cookie
  consent notice MUST appear before non-essential cookies are set.
- **FR-015**: All user-facing content MUST be in Brazilian Portuguese unless otherwise
  specified.
- **FR-016**: Site MUST NOT include patient authentication, online scheduling, patient
  portal, or CMS admin features in v1 (reserved for future versions).
- **FR-017**: Placeholder content (biography, treatment descriptions, testimonials,
  differentiators) MUST be structured so the client can replace text in content data
  without layout changes.

### Key Entities

- **Professional Profile**: Name, title, oral surgery specialty, biography (placeholder
  acceptable), CRO RS 33647, photo, experience highlights.
- **Treatment**: Title (real procedure name), short description (placeholder acceptable),
  extended description (placeholder acceptable), representative image.
- **Testimonial**: Display name (placeholder acceptable), review text (placeholder
  acceptable).
- **Contact Information**: WhatsApp +55 53 9710-7655, email, social media URLs, business
  hours.
- **Practice Differentiator**: Title and short description (placeholder acceptable).
- **Privacy Policy**: LGPD-compliant policy page accessible from footer.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of tested WhatsApp links open +55 53 9710-7655 (wa.me/555397107655).
- **SC-002**: Visitors can reach any major section (about, treatments, testimonials,
  contact) within 2 taps/clicks from any point on the page.
- **SC-003**: Site renders correctly and remains fully navigable at viewport widths of
  320px, 768px, and 1280px without horizontal overflow or unreadable text.
- **SC-004**: All meaningful images and interactive controls pass basic accessibility
  checks (alt text present, keyboard focus visible, heading hierarchy logical).
- **SC-005**: A first-time visitor can identify oral surgery as the primary specialty and
  initiate WhatsApp contact in under 60 seconds on mobile.
- **SC-006**: Page loads primary readable content within 3 seconds on a standard mobile
  connection (perceived by user, not infrastructure metric).
- **SC-007**: CRO RS 33647 and privacy policy link are visible and functional from the
  footer on all pages.
- **SC-008**: All v1 scope sections are functional; placeholder text is clearly
  structured for later client replacement (no broken or empty content blocks).

## Assumptions

- Target audience is prospective and current patients in Brazil; language is pt-BR.
- WhatsApp (+55 53 9710-7655) is the sole conversion channel for v1.
- Visual identity assets (logo, colors, fonts) are already defined and available.
- A professional photo of Dra. Jordana is available for the hero/about sections.
- **Content strategy (Q2: B)**: Developer provides placeholder/lorem text for biography,
  treatments, testimonials, and differentiators at launch; Dra. Jordana replaces with
  final approved copy in a later content update without structural changes.
- Treatment images use existing project assets or approved stock/clinical placeholders.
- Single-page architecture is sufficient for v1.
- Hosting and domain setup are out of scope for this specification.
- Analytics is not required for initial launch; if added post-launch, cookie consent
  (Q3: B) MUST be implemented per FR-014.
- Email and social media URLs in the footer may remain placeholders until the client
  provides final links.

## Out of Scope (v1)

- Patient authentication and login
- Online appointment scheduling
- Patient portal or dashboard
- Administrative panel or CMS
- Blog or news section
- Multi-language support
- Payment processing
- Email contact forms with backend storage
- Final approved copy from the client (delivered as a post-launch content replacement phase)

## Clarifications Resolved

| Question | Choice | Decision |
|----------|--------|----------|
| Q1 — Treatment scope | B | Oral surgery primary + selected general treatments; lorem/placeholder descriptions |
| Q2 — Content ownership | B | Developer ships placeholder text; client replaces later |
| Q3 — Legal/compliance | B | CRO RS 33647, LGPD privacy policy, cookie notice if analytics added |

**Official contact**: +55 53 9710-7655 | **CRO**: RS 33647
