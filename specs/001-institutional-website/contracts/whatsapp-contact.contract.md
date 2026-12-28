# Contract: WhatsApp Contact

**Version**: 1.0.0  
**Feature**: 001-institutional-website

## Purpose

Defines all WhatsApp contact touchpoints and URL invariants.

## Official Contact

| Property | Value |
|----------|-------|
| Display | +55 53 9710-7655 |
| wa.me URL | https://wa.me/555397107655 |
| E.164 (no formatting) | 555397107655 |

## Touchpoints

| Location | Element | Required attributes |
|----------|---------|---------------------|
| Hero | Primary CTA "Agendar Consulta" | `href={WHATSAPP_URL}`, opens new tab optional |
| Treatments modal | "Agendar" button | `href={WHATSAPP_URL}` |
| Contact section | "Chamar no WhatsApp" | `href={WHATSAPP_URL}`, `target="_blank"`, `rel="noreferrer"` |
| Footer | WhatsApp link | Same URL |
| Floating button | Fixed position icon | `href={WHATSAPP_URL}`, `aria-label="WhatsApp"`, `target="_blank"`, `rel="noreferrer"` |

## Optional Enhancement (v1 nice-to-have)

Pre-filled message via query param:

```text
https://wa.me/555397107655?text=Olá! Gostaria de agendar uma consulta.
```

Treatment modal MAY append treatment name to message. Not required for v1 acceptance.

## Invariants

1. All touchpoints import URL from `src/constants/contact.js`
2. Zero occurrences of legacy placeholder `5553999999999` in source
3. Floating button and hero MUST NOT use different numbers (regression test in Playwright)

## Acceptance

- SC-001: 100% of tested links match official URL
