# TaskFlow

A Next.js App Router practice project, built with TypeScript and SCSS modules. Each demo page covers one Next.js feature.

## What it covers

- **Routing:** route groups, nested layouts, dynamic routes, loading, error and not-found pages
- **Data fetching:** server components, caching, time-based and tag-based revalidation
- **Server actions:** form handling, `useActionState`, form status and redirects
- **API routes:** task endpoints with dynamic `[taskId]` routes
- **Cookies and `proxy.ts`:** a demo route guard that redirects visitors who are not logged in
- **Reusable UI:** Button, Card and Input components styled with SCSS modules

The login and cookie pages are demos and are not real authentication.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. The demo pages are in `app/(workspace)`, for example `/tasks`, `/cache-demo` and `/server-action-demo`.
