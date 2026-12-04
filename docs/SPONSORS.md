# Sponsors layout and content handoff

Issue [#80](https://github.com/ColorStack-UPRM/ColorStack-UPRM-Website/issues/80) prepares the layout and content for [#81](https://github.com/ColorStack-UPRM/ColorStack-UPRM-Website/issues/81). The Sponsors route remains unchanged in this branch. Open [the bilingual layout preview](design/sponsors.html) in a browser; it is a review artifact, not a public page.

**No sponsorship information is approved.** The repository owner confirmed on December 4, 2026 that all sponsorship content in the demo is placeholder. Use the layout, but do not publish its prices, names, benefits, sponsor relationships, popularity claim, or package year. [Content and approval questions](content/sponsors-content.md) distinguish existing assets from proposed copy and pending business details.

## Reference and desktop layout

Reference: `ColorStack-UPRM-demo-completo.pdf`, page 1, “PARA EMPRESAS” through the package callout. The PDF is a single long page. The preview preserves its hierarchy:

1. Eyebrow, large heading, introductory paragraph.
2. Four equal-width tier cards, first card dark, others light.
3. Five logo positions below the cards.
4. Dark package callout with description and two action positions.

The preview uses generic pending-content labels rather than the demo's unapproved offers. Four tiers and five logos are layout examples, not requirements for the final data. No “most chosen” badge without evidence and approval.

## Responsive behavior

| Element         | 320–639px                              | 640–1023px                                     | 1024px and wider                        |
| --------------- | -------------------------------------- | ---------------------------------------------- | --------------------------------------- |
| Container       | 16px side padding                      | 24px side padding                              | 32px side padding, 1280px maximum width |
| Introduction    | One column; heading wraps naturally    | One column; paragraph up to 60 characters wide | Same left-aligned hierarchy as demo     |
| Tier cards      | One column, natural height             | Two columns                                    | Four columns for the four-card example  |
| Logos           | Two columns, final item left aligned   | Three columns                                  | Five columns for the five-logo example  |
| Package callout | Text, then full-width action positions | Text, then wrapping actions                    | Text left and wrapping actions right    |

Use a 16px card gap and 24px internal padding. Cards grow with copy; do not truncate benefits or set a fixed height. Keep source order at every width. Use lists for benefits and logos, not a carousel. For other card counts, use a responsive grid that wraps without empty fake cards. Images use `object-fit: contain` with a bounded logo area; preserve each partner's clear space and approved colors.

## Branding and accessibility

Reuse `Container`, `Heading`, and `Button` in #81. Keep `/sponsors` as a standalone route with one `h1`; use `h2` for tiers, sponsors, and package, and `h3` for individual tier names. The review-only controls and pending labels are not production copy.

Use the existing Montserrat and JetBrains Mono fonts. Colors follow [Design Tokens](DESIGN-TOKENS.md): `surface`, `chapter-dark`, `chapter-white`, `forest-deep`, `forest`, `highlight`, `sage-800`, `sage-200`, and `line`. Use dark text on coral actions. Replace the demo's faint logo-slot labels with readable text in the review artifact; do not publish empty sponsor slots. Do not recolor third-party logos.

Actions need visible keyboard focus, meaningful names, and at least a 44px target. On dark backgrounds, use a light focus outline. Decorative marks are hidden from assistive technology. The preview has no motion or hover-only content.

## Implementation contract for issue 81

Store tiers and sponsor entries in typed data, with bilingual display strings or translation keys. Each tier needs a stable ID, approved name, display amount including currency/period, ordered benefits, and optional approved emphasis. Sponsor entries need a stable ID, display name, approved logo path, alt text, and optional confirmed website. Do not infer tier membership from a logo filename.

Keep the approved contact destination and package URL in one shared config so the Sponsors page and footer use the same values. A missing value means the action is not rendered; never use `#`, a fabricated URL, or a disabled download to represent unavailable information. Do not expose student résumé access as a benefit without an approved process.

Until content is approved, #81 may build the layout with development fixtures. Publishing a neutral holding message requires copy approval; unapproved tier cards, sponsor logos, and package actions must stay hidden. The existing footer email is evidence of a current website destination, not approval to receive sponsorship inquiries.

## Validation

Open `docs/design/sponsors.html` directly or serve the repository root. Switch between ES and EN. Check 320, 390, 640, 768, 1024, and 1440px widths. Verify every text block fits, all four cards remain in order, and review controls work with the keyboard. Check 200% text sizing and longer translated copy. Confirm pending commercial details are visibly labeled and no contact/download action is live.

Issue #80 remains open until the layout and proposed copy are reviewed and the content status is accepted. Unapproved information may remain explicitly pending in the handoff, but it must not silently become public content.

### Recorded preview checks

On December 4, 2026, the standalone preview passed 24 Chromium layout scenarios: ES and EN at 320, 390, 640, 768, 1024, and 1440px, with normal and 200% root text sizing. Normal-size checks also inspected individual elements for horizontal overflow. The language controls worked with Tab and Enter; no script or console errors were observed. Spanish mobile and English desktop screenshots were visually checked against the demo hierarchy. This is preview validation, not cross-browser acceptance of the future production page.
