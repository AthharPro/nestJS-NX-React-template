# nestJS-NX-React-template

This repository is an Nx workspace containing a NestJS API, a React (Vite) UI, and shared libraries.

This README documents the repository structure, how to build and run the API and UI, developer setup, and architecture notes intended for contributors.

**Repo At-a-Glance**
- **Root**: Nx workspace configuration, devDependencies and workspace-level tooling.
- **apps/api**: NestJS backend application.
- **apps/ui**: React frontend built with Vite.
- **libs/shared**: Shared code used by both API and UI (utilities, types, helpers).

**Quick Start**
- Install dependencies: `npm install` (or `pnpm install` / `yarn`)
- Start API (development): `npx nx serve api`
- Start UI (development): `npx nx serve ui`

See the detailed sections below for alternatives and troubleshooting.

**Project Structure**
- **apps/api/**: NestJS project. Entry: `apps/api/src/main.ts`.
- **apps/ui/**: React Vite app. Entry: `apps/ui/src/main.tsx`.
- **libs/shared/**: Reusable functions and utilities. Imported as `shared` in the API.
- **nx.json, tsconfig.base.json, package.json**: Workspace config and dependencies.

**Architecture Overview**
- The workspace uses Nx to manage multiple projects and share code.
- API: NestJS application exposing REST endpoints. The server sets a global prefix `api` in development and reads `process.env.PORT` (defaults to 3000).
- UI: React app bootstrapped with Vite and React Router. The UI calls the API at the appropriate host/port (configure base URL in environment or runtime config).
- Shared library: contains shared utilities and sample code that both projects import.

**Environment Variables**
- API: Create `apps/api/.env` (not committed). Common variable:

	- `PORT` - port for the NestJS server (defaults to `3000`).

- UI: Vite supports `import.meta.env`. Add `.env` files at `apps/ui/.env` or use Vite's mode-based env files (e.g., `.env.development`). For sensitive values, use runtime configuration or inject during build.

**Build & Run (Development)**
- Install dependencies (root):

```bash
npm install
# or pnpm install
# or yarn
```

- Serve API (dev, with hot reload):

```bash
npx nx serve api
```

- Serve UI (dev, with HMR):

```bash
npx nx serve ui
```

Notes:
- `npx nx serve <project>` runs the project's dev server as configured by Nx.
- If you prefer global Nx: `npm i -g nx` then `nx serve api`.

**Build for Production**
- Build API:

```bash
npx nx build api
```

- Build UI (produces static assets):

```bash
npx nx build ui
```

- After building, serve the API bundle with Node (or Docker) and host the UI assets using a static server or reverse-proxy from the API.

**Testing & Linting**
- Run tests for all projects via Nx:

```bash
npx nx test api
npx nx test ui
# or run all: npx nx run-many --target=test --all
```

- Lint projects:

```bash
npx nx lint api
npx nx lint ui
# or run all: npx nx run-many --target=lint --all
```

**Docker (recommended approach)**
- This repo does not include Dockerfiles by default. Recommended pattern:
	1. Add `Dockerfile` for `apps/api` (node build + run).
	2. Build UI static assets (`npx nx build ui`) and copy them into the API's image (or serve separately).
	3. Use `.dockerignore` to reduce image size.

**Developer Setup & Conventions**
- Node: use an LTS version compatible with `typescript` and dependencies (Node 18+ recommended).
- Editor: Visual Studio Code is recommended.
	- Suggested extensions: ESLint, Prettier, Nx Console (optional), TypeScript Toolbox.
- Formatting: Prettier is included as devDependency. Use the workspace Prettier config or run `npx prettier --write .`.
- Commits & PRs: follow conventional commits (optional) and include a short description, testing steps, and link to related issue.

**Code Organization Rules**
- Keep API controllers, services, and modules under `apps/api/src/app` following NestJS conventions.
- Keep UI components, routes, and pages under `apps/ui/src/app`.
- Shared types and utils should live under `libs/shared/src` and be exported from `libs/shared/src/index.ts`.

**Troubleshooting**
- If `npx nx` fails, ensure dependencies installed and run `npx nx reset` to clear the daemon cache.
- If ports conflict, set `PORT` environment variable for the API: `PORT=4000 npx nx serve api` (on Windows PowerShell use `$env:PORT=4000; npx nx serve api`).

**Where to Look Next (useful files)**
- App entry (API): [apps/api/src/main.ts](apps/api/src/main.ts)
- App entry (UI): [apps/ui/src/main.tsx](apps/ui/src/main.tsx)
- Shared lib: [libs/shared/src/lib/shared.ts](libs/shared/src/lib/shared.ts)

**Contributing**
- Fork or branch from `main`.
- Run and test locally before creating PR.
- Keep changes scoped and add tests for new logic.

---
