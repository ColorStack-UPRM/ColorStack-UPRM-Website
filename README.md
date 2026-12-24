# ColorStack UPRM Official Website

Official website for the ColorStack chapter at the University of Puerto Rico,
Mayagüez. Built and maintained by StackWorks.

**Live site:** https://colorstack-uprm-website.colorstack-uprm.workers.dev

## Purpose

- Introduce the chapter to students, faculty and sponsors
- Give prospective members a clear path to join
- Showcase our events, team and sponsors

## Stack

- FrameWork: React
- Build tool: Vite
- Language: TypeScript
- Styling: Tailwind CSS
- Hosting: Cloudflare Workers

## Structure

```
public/            static assets served as-is
src/
  assets/          images, icons, fonts
  components/      reusable UI components
  pages/           top-level page components
  styles/          global styles and Tailwind config
```

## Getting Started

Read the [Onboarding Guide](docs/ONBOARDING.md) first — it covers required
tool versions, setup, workflow, and common setup errors.

The short version:

```bash
npm install
npm run dev
```

## Maintaining the site

To update events, board members, sponsorship details, membership links or
branding, and to verify or roll back a deployment, see the
[Maintenance guide](docs/MAINTENANCE.md).

## Contributing

Before you open your first PR, read [CONTRIBUTING.md](CONTRIBUTING.md) because it covers
branch naming, commit conventions, and the merge policy. Short version: never push
to `main`, one issue per branch per PR, and only the Lead merges.

For bilingual content, see [Adding translations](docs/TRANSLATIONS.md).
To add or change events, see [Updating the events agenda](docs/EVENTS.md).
Page titles, descriptions and the sharing preview are covered in
[Page metadata and sharing preview](docs/METADATA.md).

For the proposed board page layouts and pending content requirements, see the
[Directiva design handoff](docs/DIRECTIVA.md).

## Team

StackWorks - ColorStack UPRM
