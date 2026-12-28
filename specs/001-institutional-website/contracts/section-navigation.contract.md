# Contract: Section Navigation

**Version**: 1.0.0  
**Feature**: 001-institutional-website

## Purpose

Defines anchor section IDs and navigation behavior for the single-page homepage.

## Section Registry

| Section ID | Label (navbar) | Component |
|------------|----------------|-----------|
| `#inicio` | — (logo click) | Hero |
| `#sobre` | Sobre | About |
| `#tratamentos` | Tratamentos | Treatments |
| `#avaliacoes` | Avaliações | Reviews |
| `#contato` | Contato | Contact / Footer |

## Navigation API

### `scrollToSection(sectionId: string): void`

- **Input**: Section ID including `#` prefix (e.g., `"#tratamentos"`)
- **Behavior**: `document.querySelector(sectionId)?.scrollIntoView({ behavior: "smooth" })`
- **Side effect**: If mobile menu is open, close it after scroll initiates

## Navbar Requirements

- Desktop: horizontal menu with all 4 section labels
- Mobile (≤768px): hamburger toggle reveals vertical menu
- Logo click scrolls to `#inicio`
- Active section highlighting: optional for v1; not required

## Accessibility

- Nav buttons MUST have discernible text (not icon-only without aria-label)
- Mobile menu toggle MUST have `aria-expanded` reflecting open/closed state
- Focus MUST not be lost irrecoverably when menu opens

## Acceptance

- Each navbar label reaches its section in ≤2 interactions (SC-002)
- No full page reload on section navigation
