# Initiatives content and mobile layout

The section at `/#initiatives` explains what students can do and why they might
join. What We Do introduces the activity categories; Initiatives describes the
participation experience, rather than repeating that overview.

## Content and row order

Final EN/ES text is maintained under `initiatives` in
[`es.ts`](../src/i18n/es.ts) and [`en.ts`](../src/i18n/en.ts).
[`initiatives.ts`](../src/config/initiatives.ts) selects the translation keys
and decorative icons in this order:

| Number | Initiative | Icon | Purpose |
| --- | --- | --- | --- |
| 01 | StackWorks | ▤ | Practice the issue, code review and PR workflow through a shared project |
| 02 | Technical workshops / Talleres técnicos | ⌘ | Apply tools and programming concepts |
| 03 | Mentorship and community / Mentoría y comunidad | ◎ | Learn with peers and connect outside class |
| 04 | Career preparation / Preparación de carrera | ↗ | Practice technical problems and presenting your work |

Activity examples come from the [confirmed agenda](content/confirmed-events.md)
and this repository's [contribution workflow](../CONTRIBUTING.md). Copy does
not promise alumni assignments, recorded workshops, referrals or job offers.

## Responsive behavior

The desktop reference is `ColorStack-UPRM-demo-completo.pdf`. Keep its heading,
introduction and four numbered rows with the codebase's colors and branding.
The shared `NumberedRows` component also serves What We Do.

At 320–1023px each row places number, wrapping title and decorative icon on the
first line; the description spans the row below it. At 1024px and wider, the
number, title, description and icon occupy four columns. Grid text columns use
`minmax(0, 1fr)` and long words may wrap. No content depends on hovering.

The section uses an h2 and each row an h3. The ordered list conveys sequence;
display numbers and icons are hidden from assistive technology.

## Calls to action

Participa / Participate uses `membershipLink.to` from the shared navigation
configuration and leads to `/become-a-member`. Buttons stack at narrow widths
and sit side by side when space permits.

Ver proyectos anteriores / See past projects is shown only when
`homeSectionHref('past-projects')` returns a destination. The destination is now
available as an intentional coming-soon section; do not imply completed
projects are already published there. Setting its navigation availability to
false hides this CTA as well.

## Validation

Check EN/ES at 320, 375, 768, 1024 and 1440px. Confirm the order, long description
wrapping and both CTA destinations. Any shared-row change must also be checked
in What We Do. To change one row, edit its translated description and verify
that only the matching row updates.
