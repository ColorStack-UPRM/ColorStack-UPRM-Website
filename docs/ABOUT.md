# About content and responsive layout

The homepage section at `/#about` follows the dark section, large heading,
mission paragraphs and Entrada / Retención / Éxito hierarchy in
`ColorStack-UPRM-demo-completo.pdf`. The implementation is
[`About.tsx`](../src/pages/About.tsx).

## Layout

At 320–639px, the heading, mission paragraphs and mission rows form one column.
Each row puts its label above its description. At 640px, row labels occupy an
8rem column beside their descriptions. At 1024px, the heading and mission
content become two columns. Text wraps naturally; no fixed heights or hover
interaction are needed. The board link follows the final row and points to
`/directiva`.

## Bilingual copy

The published copy lives in [`es.ts`](../src/i18n/es.ts) and
[`en.ts`](../src/i18n/en.ts), under the `about` keys. These are the source of truth,
so edits do not require maintaining a second copy of the text in this guide.

| Content | Translation keys |
| --- | --- |
| Section label and heading | `aboutLabel`, `aboutHeadline`, `aboutHeadlineHighlight` |
| Mission paragraphs | `aboutNationalMission`, `aboutChapterMission` |
| Entrada / Entry | `aboutEntryTitle`, `aboutEntryDescription` |
| Retención / Retention | `aboutRetentionTitle`, `aboutRetentionDescription` |
| Éxito / Success | `aboutSuccessTitle`, `aboutSuccessDescription` |
| Conoce la directiva / Meet the board | `aboutMeetBoard` |

Chapter activity descriptions are grounded in the [confirmed event record](content/confirmed-events.md):
Data Structures and Advanced Programming study sessions, LeetStack interview
practice and the September 21 career fair preparation workshop. The text does
not promise recruiter access or an established alumni mentoring program.

## Review

Check `/#about` in Spanish and English at 320, 375, 768, 1024 and 1440px.
Confirm the three rows stay in order, descriptions remain visible, the board
link is keyboard reachable, and the sticky header leaves the heading visible.
