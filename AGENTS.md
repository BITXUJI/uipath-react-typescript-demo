# AGENTS.md

Guidance for agents and contributors working on this React TypeScript UiPath Coded Apps project.

## Project Baseline

- Runtime: Node.js 20 or newer. Prefer Node.js 22 to match CI and Codespaces.
- Package manager: npm. Use `npm ci` in CI and clean environments.
- App stack: React, TypeScript, Vite, `@uipath/uipath-typescript`, and `@uipath/coded-apps-dev`.
- Static analysis stack: ESLint 9, JSX accessibility rules, Stylelint, Knip, npm audit, and CodeQL.
- Entry points:
  - `src/main.tsx` mounts the React app.
  - `src/App.tsx` contains the starter UI and UiPath SDK initialization flow.
  - `vite.config.ts` owns Vite and UiPath Coded Apps build configuration.
  - `uipath.json` contains local OAuth and tenant placeholders only.

## Required Checks

Run these before claiming a change is ready:

```bash
npm run lint
npm run build
```

`npm run lint` is intentionally a compound gate:

- `npm run lint:js` checks TypeScript, React hooks, React refresh, and JSX accessibility rules.
- `npm run lint:css` checks tracked CSS files with Stylelint.
- `npm run lint:unused` checks unused files, exports, dependencies, and binaries with Knip.

For dependency or workflow changes, also run:

```bash
npm audit --audit-level=high
```

Do not commit `node_modules`, `dist`, local `.env` files, or generated packages unless the user explicitly asks for an artifact.

## UiPath Coded Apps Best Practices

- Keep `base: './'` in `vite.config.ts`. UiPath Coded Apps deploy under an injected base path, and absolute asset paths can break after deployment.
- Keep `uipathCodedApps()` in the Vite plugin list for local development. It injects UiPath SDK meta tags from `uipath.json`.
- Use `new UiPath()` without hard-coded config in browser code. The SDK should read config from UiPath-injected meta tags or the local dev plugin.
- Use `getAppBase()` for React Router basenames when adding routes. Do not assume the app is served from `/` in production.
- Import static assets through Vite modules or use SDK asset helpers. Avoid hard-coded `/assets/...` paths.
- Keep `uipath.json` free of secrets. A public OAuth client ID is acceptable, but client secrets, tokens, tenant secrets, and personal credentials are not.
- Treat `redirectUri` as environment-specific. For local Vite, use the forwarded or local app URL, commonly `http://localhost:5173` or the Codespaces forwarded URL.
- Use `uip login` before `uip codedapp publish` or `uip codedapp deploy`; do not script personal tokens into repository files.

## React TypeScript Implementation Rules

- Keep ESLint on a version supported by the configured plugin ecosystem. This project uses ESLint 9 because `eslint-plugin-jsx-a11y` has not declared ESLint 10 support.
- Prefer typed component state over unstructured strings. Use union types for state machines such as loading, ready, and error states.
- Do not read or write refs during render. Initialize long-lived SDK objects with lazy `useState`, and clean up in `useEffect`.
- Call `sdk.destroy()` when a component that owns a `UiPath` instance unmounts.
- Wrap SDK calls in `try/catch` and surface useful user-facing errors. Use `getErrorDetails(error)` for consistent error messages.
- Keep UI components accessible: semantic buttons for actions, visible focus states, readable labels, and no click-only divs.
- Do not bypass JSX accessibility lint findings without a short code comment explaining the user-facing reason.
- Avoid storing authentication state in app-level globals. Let the SDK own OAuth state unless there is a clear integration reason.
- Keep tenant-aware logic behind small helper functions once it grows beyond one component. Do not scatter process, queue, task, or asset API calls across unrelated UI code.

## CSS and Dead Code Rules

- Keep CSS in tracked source files passing `npm run lint:css`. Local scratch CSS files are not part of the gate unless they are committed.
- Prefer existing design tokens in `src/index.css` before adding new colors or shadows.
- When Knip reports an unused dependency, export, file, or binary, remove it unless the usage is intentionally external.
- The `uip` binary is intentionally ignored in Knip because UiPath CLI is installed globally for local and Codespaces deployment flows.

## GitHub Actions and Security

- `ci.yml` should remain focused on deterministic build health: install, compound lint, and build.
- `security.yml` should remain focused on dependency audit and CodeQL code scanning.
- Keep workflow triggers aligned with `main` branch updates unless the release strategy changes.
- When changing workflow permissions, use the least permission needed for that job.
- Prefer official GitHub actions and pin major versions. Do not add third-party actions without a clear reason.

## Codespaces

- The devcontainer uses Node.js 22 and forwards Vite port `5173`.
- `post-create.sh` installs dependencies, UiPath CLI, and the codedapp tool.
- After opening a Codespace, update `uipath.json` with safe tenant values and run `uip login` interactively before publishing or deploying.
- If `uip tools install codedapp` fails during container creation, rerun it manually inside the Codespace.

## Deployment Flow

Typical local-to-UiPath flow:

```bash
npm ci
npm run build
uip login
npm run codedapp:pack
npm run codedapp:publish
npm run codedapp:deploy
```

Only package from a clean build. Re-run `npm run build` after any source, dependency, or Vite configuration change.
