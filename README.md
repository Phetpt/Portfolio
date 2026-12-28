# Pongpat Theramongkol | Full-Stack Software Engineer

A portfolio of web and mobile projects with case studies covering implementation and technical decisions.

## Explore the work

- **Night Market Vendor Spot Booking** — vendor reservations, daily booking limits, and admin tools. [GitHub](https://github.com/Phetpt/Night-Market-Vendor-Spot-Booking) · [Live demo](https://jonglok-frontend-sigma.vercel.app/)

- **HR management platform** — employee records, role assignments, shared UI components, and form validation at IFCG.
- **Learning platform** — course discovery, learning progress, and shared API access in React Native.
- **Personal Developer Portfolio** — responsive project pages, keyboard navigation, and theme preferences. [GitHub](https://github.com/Phetpt/Portfolio)

Open a project and copy its URL to share it. Each project has its own page. Older links using `?project=...` redirect to that page. For example, visit [the HR case study](http://localhost:5173/projects/hr-management-platform/) when running locally on Vite’s default port.

## Local development

Use Node.js 24 and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. The portfolio runs as a static React application without a backend.

| Command                | Purpose                                            |
| ---------------------- | -------------------------------------------------- |
| `npm run check`        | Run lint, formatting checks, type checks, and Knip |
| `npm run check:unused` | Find unused files, exports, and packages           |
| `npm run typecheck`    | Check TypeScript                                   |
| `npm run lint`         | Check TypeScript and React code with ESLint        |
| `npm run format:check` | Check formatting without editing files             |
| `npm run format`       | Format source files and documentation              |
| `npm run build`        | Run TypeScript checks and build into `dist/`       |
| `npm run preview`      | Serve the production build locally                 |

## Keyboard controls

Press **Ctrl+K** or **⌘K** to search visible sections and projects, download the résumé when enabled, or copy the contact email. Use the arrow keys, Home, and End to move between results. Press Enter to select a result or Escape to close the dialog.

In the screenshot viewer, use the left and right arrow keys to change images or Escape to close.

The theme follows the device preference until a visitor selects a theme.

## Architecture

React 19, TypeScript, Vite, and Tailwind CSS power the site.

- `src/data/` holds the profile, navigation, skills, experience, and projects.
- `src/features/` contains the portfolio sections, command palette, and lazy-loaded case studies.
- `src/components/` contains shared controls and page layout.
- `src/context/` and `src/hooks/` share theme and clipboard behavior across sections.
- `public/` contains the favicon, and social preview image.

## Maintaining the portfolio

Add one file per project in `src/data/projects/` and register it in `index.ts`. Array order controls the cards and previous/next links. Set `featured: true` for a two-column card. Remove the entry and import to unpublish a project. Card tags summarize the full stack table. Use a unique lowercase, hyphenated ID for each page. Review the homepage introduction, project subtitle, and metadata if the project list changes.

The Projects grid fills the last row on desktop and tablet. Phones show only published projects. Contact links and availability use `src/data/profile.ts`.

Rebuild after changing `src/config/features.ts`.

Set `resumeDownload` in `src/config/features.ts` to control the download buttons, search command, and publication of `src/assets/documents/resume.pdf`. Rebuild and deploy the complete `dist/` directory after changing it. Remove any old hosted PDF and clear cached copies when disabling downloads. This setting does not restrict repository access.

## Deployment

Publish the contents of `dist/` to a static host. For a subdirectory, pass its path to Vite, for example `npm run build -- --base=/portfolio/`. Set `VITE_SITE_URL` to the public site URL including any subdirectory to generate absolute social image and canonical URLs at build time. Local builds work without this variable. The build creates `projects/<id>/index.html` for each enabled project. Enable directory indexes and use `404.html` for missing paths so invalid URLs return HTTP 404.

Copy `.env.example` to `.env.local` to configure the public URL. Its path must match the Vite base. A configured build generates `sitemap.xml` from the homepage and published projects. Root deployments also generate `robots.txt`. For subdirectory deployments, reference the generated sitemap in the host’s root `robots.txt`.

## Contact

[Email](mailto:pongpat.thera@gmail.com) · [GitHub](https://github.com/Phetpt) · [LinkedIn](https://www.linkedin.com/in/pongpat-theramongkol/)
