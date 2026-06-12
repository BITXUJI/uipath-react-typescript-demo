# UiPath Coded Apps Starter

React + Vite + TypeScript starter for UiPath Coded Apps.

## Prerequisites

- Node.js 20.x or newer
- npm 9.x or newer
- UiPath CLI with the Coded Apps tool when you are ready to package or deploy

Install the UiPath CLI and Coded Apps tool:

```bash
npm install -g @uipath/cli
uip tools install codedapp
```

## Configure UiPath

Update `uipath.json` with values from your UiPath Automation Cloud tenant:

```json
{
  "clientId": "your-oauth-client-id",
  "scope": "OR.Execution OR.Folders",
  "orgName": "your-org",
  "tenantName": "your-tenant",
  "baseUrl": "https://api.uipath.com",
  "redirectUri": "http://localhost:5173"
}
```

Use a public OAuth application/client ID. Do not put client secrets in this file.

## Develop

```bash
npm install
npm run dev
```

The Vite plugin from `@uipath/coded-apps-dev` reads `uipath.json` and injects the local SDK meta tags during development.

## Static Checks

Run the full local quality gate:

```bash
npm run lint
```

This runs:

- `npm run lint:js` for TypeScript, React, hooks, refresh, and JSX accessibility rules.
- `npm run lint:css` for tracked CSS files with Stylelint.
- `npm run lint:unused` for unused files, exports, dependencies, and scripts with Knip.

## Build and Package

```bash
npm run build
npm run codedapp:pack
```

After packaging, sign in and publish/deploy with:

```bash
uip login
npm run codedapp:publish
npm run codedapp:deploy
```

## Project Layout

- `src/App.tsx` contains the starter UI and SDK initialization flow.
- `eslint.config.js`, `stylelint.config.js`, and `knip.json` define the local static analysis rules.
- `vite.config.ts` enables relative asset paths and the UiPath Coded Apps plugin.
- `uipath.json` stores local OAuth and tenant configuration placeholders.

References:

- https://uipath.github.io/uipath-typescript/coded-apps/getting-started/
- https://docs.uipath.com/uipath-cli/standalone/latest/user-guide/uip-codedapp
