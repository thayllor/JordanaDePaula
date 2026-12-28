# Contract: Content Data Modules

**Version**: 1.0.0  
**Feature**: 001-institutional-website

## Purpose

Defines the interface between static content data modules and presentation components.
All user-visible copy MUST be sourced from these modules (not hardcoded in components).

## Modules

### `src/constants/contact.js`

```javascript
export const WHATSAPP_URL = "https://wa.me/555397107655";
export const WHATSAPP_DISPLAY = "+55 53 9710-7655";
```

**Invariant**: No component may hardcode a different WhatsApp URL.

### `src/data/site.js`

Exports `siteConfig` object conforming to SiteConfig entity (see data-model.md).

Required keys: `whatsappDisplay`, `whatsappUrl`, `email`, `cro`, `businessHours`.

### `src/data/profile.js`

Exports `profile` object conforming to ProfessionalProfile entity.

### `src/data/treatments.js`

Exports `treatments` array. Each item MUST include `category: "oral-surgery" | "general"`.

### `src/data/reviews.js`

Exports `reviews` array. Minimum length: 3.

### `src/data/differentials.js`

Exports `differentials` array. Minimum length: 4.

## Consumer Components

| Module | Consumers |
|--------|-----------|
| contact.js | Hero, Contact, Footer, WhatsappButton, TreatmentModal |
| site.js | Footer, Contact |
| profile.js | Hero, About |
| treatments.js | Treatments, TreatmentModal |
| reviews.js | Reviews |
| differentials.js | Differentials |

## Change Policy

Content updates by the client MUST only modify data module files. Component changes are
required only when adding new fields or sections.
