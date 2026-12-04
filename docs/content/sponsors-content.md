# Sponsors content and approval questions

## Approval status

As of December 4, 2026, the repository owner confirms that **no sponsorship information is approved** and that all content in the demo is placeholder. This includes the introductory claims and package date, not only the prices. The demo supplies a layout reference; it does not establish current sponsorship agreements.

## Ask the sponsorship team

Send these questions to the chapter's sponsorship or fundraising lead and have the chapter's designated approver confirm the final answers. Request answers even when the answer is “not decided” or “not available.”

1. **Offer and term:** What sponsorship levels should we offer, in what order? For each, provide its exact name, amount, currency, whether the price is fixed or a minimum, and whether it applies per semester, academic year, event, or another period. What are the effective dates? Are in-kind or custom sponsorships available?
2. **Benefits:** What exactly is included at each level? Specify logo placements, number and type of social mentions, event participation, talks, recruiting activities, and any capacity limits or conditions. Who is responsible for delivering each benefit? If résumé access is offered, what approved student-consent and access process supports it?
3. **Public wording:** What may we say sponsorship funds support? Are any chapter reach or audience figures approved for publication, and what date/source supports them? Who will approve the Spanish and English descriptions? Is a featured tier desired? Do not use “most chosen” unless it is substantiated.
4. **Current sponsors:** Which organizations may be publicly listed now? For each, provide the exact public name, official website, approved tier/order if applicable, current sponsorship dates, permission to display the logo, logo files (prefer SVG or transparent PNG), and any brand rules. If there are none, say so; do not fill the area with prospective partners.
5. **Contact:** Which monitored email address or form should receive sponsorship inquiries? Who owns it? May we publish it? Confirm whether `colorstack@uprm.edu` is the right destination; it appears in the current footer but is not yet confirmed for sponsorship.
6. **Package:** Is there an approved sponsorship PDF? Send the final file, public title, language(s), version/effective dates, and approval owner. Confirm that its terms match the website. If none exists, who will prepare and approve it? Leave the download hidden until then.
7. **Approval and launch fallback:** Who signs off on the offer, copy, logos, and PDF, and by when? If approval is not ready for launch, may we show only a neutral introduction and a confirmed contact link? Confirm which sections must remain hidden.

## Existing repository facts and assets

| Item                      | Source                                                                                                                         | What is established                                                                               |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| Public route              | `src/App.tsx`                                                                                                                  | `/sponsors` exists; its page currently contains only a heading                                    |
| Spanish navigation label  | `src/i18n/es.ts`                                                                                                               | “Auspiciadores” is already used                                                                   |
| English navigation label  | `src/i18n/en.ts`                                                                                                               | “Sponsors” is already used                                                                        |
| Chapter identity          | `public/colorstack-uprm-logo-transparent.png`, `public/colorstack-uprm-logo-with-name.png`, `public/colorstack-mark-white.png` | Existing chapter branding assets, not sponsor logos                                               |
| Fonts and colors          | `public/fonts/`, `src/styles/index.css`                                                                                        | Existing project visual system                                                                    |
| Current contact link      | `src/components/Footer.tsx`                                                                                                    | `mailto:colorstack@uprm.edu` is currently displayed; sponsorship routing still needs confirmation |
| Sponsor logos and package | None identified in repository                                                                                                  | Obtain approved files; do not substitute another chapter's package                                |

## Demo content that must not be treated as approved

The reference's page 1 shows Ceiba ($2,500+), Flamboyán ($1,000), Quenepo ($500), and Semilla ($250). Its benefits include logo exposure, talks or info sessions, résumé-book access, event presence, and social recognition. It also shows “Más escogido,” five “Tu logo aquí” slots, and a “Paquete de auspicio 2026–2027” callout. All are placeholders. Do not interpret the dollar sign as a confirmed currency or the year as an approved term.

The demo intro claims support pays for workshops, materials, and conference transport and offers access to students seeking internships. Those claims also need approval. The neutral proposed copy below avoids promising those outcomes.

## Proposed bilingual copy

These strings are **drafts for approval**, including both translations. Only the existing navigation labels above are already in use. Tier names, amounts, benefits, logo names, and package dates are deliberately absent.

| Proposed key              | Español                                                           | English                                                     |
| ------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------- |
| `sponsorsEyebrow`         | Para empresas                                                     | For companies                                               |
| `sponsorsHeadline`        | Auspicia el capítulo                                              | Sponsor our chapter                                         |
| `sponsorsIntro`           | Conoce las oportunidades de colaboración con ColorStack UPRM.     | Explore opportunities to collaborate with ColorStack UPRM.  |
| `sponsorsTiersHeading`    | Niveles de auspicio                                               | Sponsorship levels                                          |
| `sponsorsPartnersHeading` | Nuestros auspiciadores                                            | Our sponsors                                                |
| `sponsorsPackageHeading`  | Paquete de auspicio                                               | Sponsorship package                                         |
| `sponsorsPackageBody`     | Consulta los niveles y beneficios en nuestro paquete de auspicio. | Explore the levels and benefits in our sponsorship package. |
| `sponsorsDownload`        | Descargar PDF                                                     | Download PDF                                                |
| `sponsorsContact`         | Escríbenos                                                        | Contact us                                                  |

The partners heading is only appropriate when approved sponsor entries exist. Package copy and download label are only appropriate when the package is available. If a holding state is approved, use “Estamos preparando la información de auspicio.” / “We’re preparing our sponsorship information.” Keep contact hidden until its destination is confirmed.

## Approval record to complete

For each item, record the final value/file, approver, approval date, and applicable term: layout, Spanish copy, English copy, tier terms, benefits, sponsor listing/logo permissions, contact destination, package PDF, and any launch holding state. Blank fields mean pending, not approved.
