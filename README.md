# test-frontend-agent

React application built with Vite and TypeScript.

## Prerequisites

- Node.js 22 (22.13 or later within the 22.x release).
- npm.

## Getting started

```sh
nvm use
npm install
npm run dev
```

Open the local URL printed by Vite. If you do not use nvm, install the required Node.js version directly.

## Scripts

| Command                | Purpose                                             |
| ---------------------- | --------------------------------------------------- |
| `npm run dev`          | Start the development server                        |
| `npm run build`        | Type-check and create a production build in `dist/` |
| `npm run preview`      | Preview the production build locally                |
| `npm run typecheck`    | Check TypeScript                                    |
| `npm run lint`         | Run ESLint                                          |
| `npm run format`       | Format files with Prettier                          |
| `npm run format:check` | Check formatting                                    |

## Structure

- `src/main.tsx` Application entry point.
- `src/app/` Root component and application-wide setup.
- `src/index.css` Global styles.
- `vite.config.ts` Vite configuration.
- `tsconfig*.json` TypeScript configuration.

Add feature modules under `src/features/` and reusable components under `src/components/` as the application grows.
