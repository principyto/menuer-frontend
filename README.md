# Menuer: front end

Menuer is a restaurant management platform. This repository holds its front end: the dashboard where staff build and manage digital menus. The interface is in Spanish.

Built by Daniel Cerda Cortes ([principyto](https://github.com/principyto)) together with Jorge ([jofer86](https://github.com/jofer86)), a senior developer who owns the back end. We used Kiro AI IDE while building it. The back end is private and isn't included here. This code is shared with Jorge's agreement.

## Where to look first

- [`app/hooks/use-sse.ts`](app/hooks/use-sse.ts): live updates over Server-Sent Events. If the connection drops, it reconnects by itself and waits longer after each failed try, up to 30 seconds. The order, kitchen and customer hooks beside it build on this one.
- [`app/components/menu-builder`](app/components/menu-builder): the menu editor.
- [`app/lib/api-client.ts`](app/lib/api-client.ts): the typed API client.

## Not finished in this version

These pages are placeholders: kitchen, bar, products, reports, settings, support, QR codes and changelog. The live-update hooks aren't connected to a screen yet.

The menus, menu editor, sections, orders, tables, cash close-out, dashboard, login and register pages are built.

## Built with

TypeScript, React 19, React Router 7 (server-side rendering), Tailwind CSS 4, Zod, dnd-kit and Vitest.

## Run it

You need Node.js 20 or newer.

```bash
npm ci
cp .env.example .env
npm run dev
```

The app needs the Menuer API at `VITE_API_URL` to log in and load data. Without it you can open the login and register pages, but not the dashboard.

## Checks

```bash
npx vitest run
npm run typecheck
npm run lint
npm run build
```
