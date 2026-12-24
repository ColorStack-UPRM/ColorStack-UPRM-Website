# Maintaining the website

How the chapter updates the site after launch. Every change, even a one-line
content edit, goes through a branch and a pull request (see
[Workflow](#workflow)).

- **Production:** https://colorstack-uprm-website.colorstack-uprm.workers.dev
- **Repository:** https://github.com/ColorStack-UPRM/ColorStack-UPRM-Website

## Common updates

| To change                    | Edit                                                           | Guide                                                         |
| ---------------------------- | -------------------------------------------------------------- | ------------------------------------------------------------- |
| Events                       | `src/config/events.ts`                                         | [EVENTS.md](EVENTS.md)                                        |
| Board members and portraits  | `src/config/board.ts`, portraits in `public/images/board/`     | [DIRECTIVA.md](DIRECTIVA.md#editing-the-production-page)      |
| Sponsorship tiers and amount | `src/config/sponsors.ts` (`sponsorTiers`)                      | [SPONSORS.md](SPONSORS.md#editing-the-production-page)        |
| Sponsor logos                | `src/config/sponsors.ts` (`sponsors`), logo files in `public/` | [SPONSORS.md](SPONSORS.md#editing-the-production-page)        |
| Sponsorship email            | `src/config/sponsors.ts` (`sponsorshipLinks.email`)            | Used by the Sponsors page and the footer                      |
| Membership application links | `src/config/membershipLinks.ts`                                | `national` is ColorStack National, `chapter` is the UPRM form |
| Instagram, GitHub, national  | `src/config/community.ts`                                      | Used by the footer and the Events callout                     |
| Any visitor-facing text      | `src/i18n/es.ts` and `src/i18n/en.ts`                          | [TRANSLATIONS.md](TRANSLATIONS.md)                            |
| Page titles and sharing card | `usePageMeta` in each page, defaults in `index.html`           | [METADATA.md](METADATA.md)                                    |

Lists in `src/config/` are shown in array order. Every new text key needs an
entry in both language files; the build fails if Spanish and English drift
apart.

### Replacing the sponsorship PDF

1. Export the new proposal as a PDF.
2. Put it in `public/documents/`, named after its period, for example
   `colorstack-uprm-sponsorship-proposal-2027-2028.pdf`.
3. Point `sponsorshipLinks.proposal` in `src/config/sponsors.ts` to the new
   path. The Sponsors page and the footer both read this value.
4. Delete the old PDF in the same PR so it stops being served.
5. If the tiers or amounts changed, update `sponsorTiers` to match.

Leave `proposal` or `email` empty to hide that link everywhere.

### Past Projects

The Past Projects section on Home (`/#past-projects`) currently shows a
coming-soon message with a link to Initiatives. Once the chapter has finished
projects to show, replace the block marked _Coming-soon state_ in
`src/pages/PastProjects.tsx` with the project list.

To hide the section instead, set `available: false` for `past-projects` in
`src/config/navigation.ts`, which removes its navigation, footer and
Initiatives links, and remove `<PastProjects />` from `src/pages/Home.tsx`.

## Where things live

| What                      | Where                                                                                 |
| ------------------------- | ------------------------------------------------------------------------------------- |
| Spanish and English text  | `src/i18n/es.ts`, `src/i18n/en.ts`                                                    |
| Color and font tokens     | `@theme` in `src/styles/index.css`, explained in [DESIGN-TOKENS.md](DESIGN-TOKENS.md) |
| Logos                     | `public/colorstack-uprm-logo-*.png`, `public/colorstack-mark-*`                       |
| Favicon and sharing image | `public/favicon.png`, `public/apple-touch-icon.png`, `public/og-image.png`            |
| Hero photo                | `public/images/hero/`, see [HERO-PHOTO.md](HERO-PHOTO.md)                             |
| Fonts                     | `public/fonts/`                                                                       |
| Navigation and sections   | `src/config/navigation.ts`, see [NAVIGATION.md](NAVIGATION.md)                        |

Don't change the brand colors (`chapter-green`, `chapter-white`,
`chapter-dark`) or the logo files without the board's approval.

## Workflow

[CONTRIBUTING.md](../CONTRIBUTING.md) has the full rules. In short:

1. Open or pick an issue.
2. Branch off an up-to-date `main`: `<type>/<issue-number>-<short-description>`.
3. Commit with Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`).
4. Run `npm run lint` and `npm run build`.
5. Push and open a PR with the template filled in and `Closes #N`.
6. CI (**Lint, typecheck, build**) and **Workers Builds** must pass.
7. The Lead (see `.github/CODEOWNERS`) reviews and merges. `main` is
   protected, and nobody pushes to it directly.

Every PR branch gets its own preview from Cloudflare Workers Builds at
`https://<branch-name>-colorstack-uprm-website.colorstack-uprm.workers.dev`,
with `/` in the branch name replaced by `-`. The Cloudflare bot comment on the
PR links it. Review content changes there before merging.

## Deployment

Hosting is Cloudflare Workers (project `colorstack-uprm-website`, configured in
`wrangler.jsonc`). Merging to `main` builds and deploys production
automatically. There is no manual deploy step.

### Verifying a deployment

1. On the merged PR (or the merge commit on `main`), confirm **Workers Builds:
   colorstack-uprm-website** passed. Its link opens the build log.
2. Open production in a private window and hard-refresh.
3. Check the change in both languages, plus one direct page URL (for example
   `/sponsors`) and a refresh on it.
4. For link changes, follow the link without submitting any form.

### Rolling back

Preferred: on GitHub, open the merged PR that caused the problem and click
**Revert**. That creates a revert PR; merge it like any other and production
redeploys the previous state. `main` keeps matching what is live.

Emergency: in the Cloudflare dashboard, open **Workers & Pages →
colorstack-uprm-website → Deployments**, choose the last good version and
select **Rollback**. Production switches right away. Afterwards, still revert
the bad change on `main`; otherwise the next merge deploys it again.

## Maintainers

| Area       | Who                                                                                                                     |
| ---------- | ----------------------------------------------------------------------------------------------------------------------- |
| Lead       | `@josean-ralat`: reviews and merges every PR (`.github/CODEOWNERS`)                                                     |
| Repository | Admins: `@josean-ralat`, `@amtrevisan`, `@anthonyTorres300`. Maintain: `@pedro-0721`, `@pedroRivera099`, `@NormarieUPR` |
| Hosting    | Cloudflare account `colorstack-uprm`. Record the account owner during the handoff.                                      |

When maintainers change, update repository access under **Settings →
Collaborators and teams**, Cloudflare access under **Manage account →
Members**, `.github/CODEOWNERS`, and this table.

## Handoff record

| Date | Outgoing | Maintainer | Notes |
| ---- | -------- | ---------- | ----- |
|      |          |            |       |
