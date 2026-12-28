# cipher-v4

Next.js (App Router + Turbopack) project with TypeScript and standalone output.

## Setup & Verification

```bash
npm install
npx next typegen
npx tsc --noEmit
npm run lint
npm run build
npm run dev
```

## Repository Hygiene

- Legacy rebuild/patch scripts and duplicate files were moved to scripts/legacy/ or isolated outside the workspace under ../cipher-v4-archive/.
- 
ext.config.ts keeps 	ypescript.ignoreBuildErrors: false and eactStrictMode: true.
- 	sconfig.json excludes 
ode_modules and _archive_backups.