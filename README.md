# Pongpat Theramongkol | Full-Stack Software Engineer

A portfolio of web and mobile projects, with case studies and architecture decision records that explain the choices behind the code.

## Explore the work

- **HR management platform** — employee records, role assignments, shared UI components, and request caching at IFCG.
- **Learning platform** — course discovery, learning progress, and shared API access in React Native.

Open a case study and copy its URL to share it. The `project` query parameter restores the selected project on reload. For example, visit [the HR case study](http://localhost:5173/?project=hr-management-platform) when running locally on Vite’s default port.

## Local development

Use Node.js 24 and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. The portfolio runs as a static React application without a backend.

| Command                | Purpose                                      |
| ---------------------- | -------------------------------------------- |
| `npm run lint`         | Check TypeScript and React code with ESLint  |
| `npm run format:check` | Check formatting without editing files       |
| `npm run format`       | Format source files and documentation        |
| `npm run build`        | Run TypeScript checks and build into `dist/` |
| `npm run preview`      | Serve the production build locally           |

## Keyboard controls

Press **Ctrl+K** or **⌘K** to search sections, projects, and decisions, download the résumé, or copy the contact email. Use the arrow keys, Home, and End to move between results. Press Enter to select a result or Escape to close the dialog.

The decision tabs also support arrow keys, Home, and End. The theme follows the device preference until a visitor selects a theme.

## Architecture

React 19, TypeScript, Vite, and Tailwind CSS power the site.

- `src/data/` holds the profile, navigation, skills, experience, projects, metrics, and decisions.
- `src/features/` contains the portfolio sections, command palette, and lazy-loaded case studies.
- `src/Components/` contains shared controls and page layout.
- `src/context/` and `src/hooks/` share project, theme, and decision state across sections.
- `public/` contains the résumé, favicon, and social preview image.

## Deployment

Publish the contents of `dist/` to a static host. For a subdirectory, pass its path to Vite, for example `npm run build -- --base=/portfolio/`. Set `VITE_SITE_URL` to the public site URL including any subdirectory to generate absolute social image and canonical URLs at build time. Local builds work without this variable.

## Contact

[Email](mailto:pongpat.thera@gmail.com) · [GitHub](https://github.com/Phetpt) · [LinkedIn](https://www.linkedin.com/in/pongpat-theramongkol/)
