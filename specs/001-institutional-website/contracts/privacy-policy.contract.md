# Contract: Privacy Policy Page

**Version**: 1.0.0  
**Feature**: 001-institutional-website

## Purpose

Defines the LGPD privacy policy route and footer link contract.

## Route

| Path | Component | Basename-aware |
|------|-----------|----------------|
| `/privacidade` | `PrivacyPolicy.jsx` | Yes (`/JordanaDePaula/privacidade` in production) |

## Footer Link

- Label: "Política de Privacidade" (or equivalent pt-BR)
- Target: router `Link` to `/privacidade` (not external URL)
- Visible on homepage footer on all viewport sizes

## Page Content Requirements (FR-014)

Minimum sections (pt-BR):

1. **Identificação do responsável** — Dra. Jordana de Paula, CRO RS 33647, contact email
2. **Dados coletados** — Currently none via forms; future analytics disclosure
3. **Finalidade** — Institutional site communication
4. **Direitos do titular** — LGPD rights (access, correction, deletion request)
5. **Contato para privacidade** — Email or WhatsApp for data requests
6. **Última atualização** — ISO date displayed

## Navigation

- Page MUST include link back to homepage (`/` or "Voltar ao site")
- Shared footer MAY be included for consistency

## Cookie Consent (Conditional)

- **v1 launch**: No cookie banner (no analytics cookies set)
- **If analytics added**: MUST implement consent banner before non-essential cookies per FR-014
- Privacy policy MUST mention potential future use of analytics cookies

## Acceptance

- SC-007: CRO and privacy link visible and functional from footer
- Privacy route renders without console errors in production build
