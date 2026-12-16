# Sponsors layout and content handoff

Issue [#80](https://github.com/ColorStack-UPRM/ColorStack-UPRM-Website/issues/80) prepares the layout and content for [#81](https://github.com/ColorStack-UPRM/ColorStack-UPRM-Website/issues/81). The page is implemented at `/sponsors` (see [Editing the production page](#editing-the-production-page)). [The bilingual layout preview](design/sponsors.html) remains as the design reference; it is not a public page.

The layout uses the demo PDF; the sponsorship content now uses `ColorStack UPRM Sponsorship Proposal.docx.pdf`, supplied by the repository owner on December 6, 2026. The owner authorized incorporating the answered information into this draft. Page 6 supplies the four tiers and their benefits; page 5 supplies the use of funds. The old demo's offers remain placeholders and are not used.

| Tier     | Amount shown in proposal |
| -------- | ------------------------ |
| Bronze   | $500                     |
| Silver   | $1,000                   |
| Gold     | $2,000                   |
| Platinum | $3,500                   |

The preview includes every included benefit in page 6's comparison table, retaining quantities and distinctions such as first-look résumé access and the Platinum report/debrief call. Expand “All benefits” on each card to inspect the terms. Tier names stay as written in the proposal in both languages; Spanish descriptions are editorial translations for review. No annual or semester price suffix is inferred from the proposal's 2026–2027 cover.

Funding copy covers cloud hosting, database services, microcontrollers, networking equipment, GPU resources, food, refreshments, and prizes (page 5). Membership totals are omitted because the source uses both 164 and 162. Employers of members/alumni are not presented as sponsors.

The chapter has no current sponsors (confirmed by the repository owner on December 15, 2026). Chapter President Anthony Torres approved publishing the full proposal PDF on December 15, 2026, including the contact details on pages 2 and 7. It is served from `/documents/colorstack-uprm-sponsorship-proposal-2026-2027.pdf` (`public/documents/`), and the preview's “Download PDF” action links to it. “Contact us” opens an email to colorstack@uprm.edu, the same address used in the footer and on the proposal.

## Reference and desktop layout

Reference: `ColorStack-UPRM-demo-completo.pdf`, page 1, “PARA EMPRESAS” through the package callout. The PDF is a single long page. The preview preserves its hierarchy:

1. Eyebrow, large heading, introductory paragraph.
2. Four equal-width tier cards, Platinum dark green, others light.
3. Five logo positions below the cards (omitted; see below).
4. Dark package callout with description and two action positions.

The four tiers follow the proposal's order: Bronze, Silver, Gold, Platinum. The demo's logo row is left out of the preview because the chapter has no current sponsors. Platinum uses the dark green style to highlight the highest-value package, as requested by the repository owner. No “most chosen” badge is used.

## Responsive behavior

| Element         | 320–639px                              | 640–1023px                                     | 1024px and wider                        |
| --------------- | -------------------------------------- | ---------------------------------------------- | --------------------------------------- |
| Container       | 16px side padding                      | 24px side padding                              | 32px side padding, 1280px maximum width |
| Introduction    | One column; heading wraps naturally    | One column; paragraph up to 60 characters wide | Same left-aligned hierarchy as demo     |
| Tier cards      | One column, natural height             | Two columns                                    | Four columns for the four-card example  |
| Logos (future)  | Two columns, final item left aligned   | Three columns                                  | Up to five columns                      |
| Package callout | Text, then full-width action positions | Text, then wrapping actions                    | Text left and wrapping actions right    |

Use a 16px card gap and 24px internal padding. Cards grow with copy; do not truncate benefits or set a fixed height. Keep source order at every width. Use lists for benefits and logos, not a carousel. For other card counts, use a responsive grid that wraps without empty fake cards. Images use `object-fit: contain` with a bounded logo area; preserve each partner's clear space and approved colors.

## Branding and accessibility

Reuse `Container`, `Heading`, and `Button` in #81. Keep `/sponsors` as a standalone route with one `h1`; use `h2` for tiers, sponsors (when present), and package, and `h3` for individual tier names. The review-only controls are not production copy.

Use the existing Montserrat and JetBrains Mono fonts. Colors follow [Design Tokens](DESIGN-TOKENS.md): `surface`, `chapter-dark`, `chapter-white`, `forest-deep`, `forest`, `highlight`, `sage-800`, `sage-200`, and `line`. Use dark text on coral actions. Do not publish empty or placeholder sponsor slots. Do not recolor third-party logos.

Actions need visible keyboard focus, meaningful names, and at least a 44px target. On dark backgrounds, use a light focus outline. Decorative marks are hidden from assistive technology. Cards lift slightly and gain a shadow on pointer hover; disclosure chevrons rotate when opened. Reduced-motion preferences disable the lift and transitions. No content depends on hover. Native details/summary controls expose complete benefit lists with keyboard support; do not hide any benefits solely behind hover.

## Implementation contract for issue 81

Store tiers and sponsor entries in typed data; the sponsor list starts empty, with bilingual display strings or translation keys. Each tier needs a stable ID, approved name, display amount including currency/period, ordered benefits, and optional approved emphasis. Sponsor entries need a stable ID, display name, approved logo path, alt text, and optional confirmed website. Do not infer tier membership from a logo filename.

Keep the contact destination (`mailto:colorstack@uprm.edu`) and package URL (`/documents/colorstack-uprm-sponsorship-proposal-2026-2027.pdf`) in one shared config so the Sponsors page and footer use the same values. A missing value means the action is not rendered; never use `#`, a fabricated URL, or a disabled download to represent unavailable information. The proposal includes Resume Book access at every level and first look for Platinum; preserve this distinction in the copy. Implementing actual access or distributing student data is outside this page.

The sourced tier and funding copy is ready for implementation review in #81. Render the sponsors section only when the list has at least one confirmed entry; with no current sponsors it does not appear.

## Validation

Open `docs/design/sponsors.html` directly or serve the repository root. Switch between ES and EN. Check 320, 390, 640, 768, 1024, and 1440px widths. Verify every text block fits, all four cards remain in order, and review controls work with the keyboard. Check 200% text sizing and longer translated copy. Confirm “Download PDF” opens the proposal, and “Contact us” starts an email to colorstack@uprm.edu.

Issue #80 remains open until the layout and proposed copy are reviewed and the content status is accepted. Unapproved information may remain explicitly pending in the handoff, but it must not silently become public content.

### Recorded preview checks

On December 4, 2026, the standalone preview passed 24 Chromium layout scenarios: ES and EN at 320, 390, 640, 768, 1024, and 1440px, with normal and 200% root text sizing. Normal-size checks also inspected individual elements for horizontal overflow. The language controls worked with Tab and Enter; no script or console errors were observed. Spanish mobile and English desktop screenshots were visually checked against the demo hierarchy. This is preview validation, not cross-browser acceptance of the future production page.

On December 15, 2026, after the proposal content, PDF and contact changes, the preview was rechecked in headless Chromium: the page loaded with no console messages, the PDF was served as `application/pdf` and matched the supplied file byte for byte, and the two package actions linked to the PDF and `mailto:colorstack@uprm.edu`. The Spanish desktop layout at 1440px was checked visually. Narrow widths were not rechecked in this pass because headless Chrome does not render below 500px.

## Editing the production page

- `src/config/sponsors.ts` holds the tiers, the sponsor list and the shared links. Array order is display order.
- Each benefit is a translation key plus an optional detail key (for example, "Company table" plus "3 events"). Add new wording to both `src/i18n/es.ts` and `src/i18n/en.ts`.
- `featured: true` gives a tier the dark green card.
- `sponsorshipLinks` is shared with the footer. An empty value hides its link.
- The sponsors section only appears once `sponsors` has an entry. Each entry needs an approved logo in `public/`, its intrinsic width and height, and optionally the company website.
- `src/components/SponsorTierCard.tsx` renders one tier; `src/pages/Sponsors.tsx` composes the page.
