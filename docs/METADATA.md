# Page metadata and sharing preview

## Page titles and descriptions

Each standalone page calls `usePageMeta` with translation keys:

```tsx
usePageMeta({ title: 'sponsors', description: 'sponsorsIntro' })
```

The tab title becomes `<title> | ColorStack UPRM`. Leave `title` out to show only
`ColorStack UPRM`, as Home does. The hook updates the title, description and
Open Graph text again whenever the language changes, so both keys need an
entry in `src/i18n/es.ts` and `src/i18n/en.ts`.

| Route              | Title key        | Description key         |
| ------------------ | ---------------- | ----------------------- |
| `/`                | none             | `chapterDescription`    |
| `/directiva`       | `boardPageTitle` | `boardIntro`            |
| `/become-a-member` | `membership`     | `membershipDescription` |
| `/sponsors`        | `sponsors`       | `sponsorsIntro`         |
| Not found          | `notFound`       | `chapterDescription`    |

## Sharing preview

WhatsApp, Instagram, LinkedIn, iMessage and similar apps do not run
JavaScript. They read the defaults in `index.html`: the Spanish Home title and
description, Open Graph tags and `twitter:card`. Every shared link shows that
same preview.

| File                          | Size     | Purpose                 |
| ----------------------------- | -------- | ----------------------- |
| `public/og-image.png`         | 1200×630 | Sharing image           |
| `public/favicon.png`          | 48×48    | Browser tab icon        |
| `public/apple-touch-icon.png` | 180×180  | Home-screen icon on iOS |

All three come from `public/colorstack-uprm-logo-green-background.png`. The
sharing image repeats the footer wordmark on `chapter-dark`. If you replace it,
keep the same file name and size.

`og:image` must be an absolute URL. It points to the production site,
`https://colorstack-uprm-website.colorstack-uprm.workers.dev`. If the chapter
moves to a custom domain, update that URL in `index.html`.

To check a deployed preview, paste a page URL into a sharing debugger such as
[opengraph.xyz](https://www.opengraph.xyz/) or LinkedIn's
[Post Inspector](https://www.linkedin.com/post-inspector/).
