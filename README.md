# SpaceX Explorer (Next.js + TypeScript)

A polished frontend that explores SpaceX launches using the public [SpaceX API v4](https://api.spacexdata.com/v4).  
Focus areas: robust TypeScript types, great UX (loading/empty/error), performance (virtualization, caching), and accessibility.

## Tech
- **Next.js 14 (App Router) + TypeScript**
- **React Query** for caching, dedupe, retries, background refresh
- **Zustand (persist)** for favorites (LocalStorage)
- **react-window** for virtualized long lists + infinite scroll
- **Tailwind CSS** for styling
- **Zod** to validate/derive strong types from API responses
- **Recharts** (optional stats page)

## Why App Router?
- Server Components + `next` fetch caching for static-ish resources.
- Co-locates routes and UI; simpler data flow.
- Still uses **client components** with **React Query** for mutations/infinite queries where needed.
- Could use Pages Router too; App Router chosen for modern patterns.

## Getting Started

```bash
pnpm i   # or npm i / yarn
pnpm dev # http://localhost:3000
```

## Core Features

### Launches List (`/`)
- Uses **POST `/launches/query`** with server-side pagination.
- Filters: upcoming/past, success/failure, date range.
- Sort: date/name.
- Search by mission name (case-insensitive regex).
- Infinite scrolling (prefetch next page near the end) with **react-window** virtualization.
- Well-defined **loading/skeleton**, **empty**, and **error with retry** states.

### Launch Detail (`/launches/[id]`)
- Fetches **launch**, plus **rocket** and **launchpad** by ID.
- Shows badges for success/failure/TBD, details, external links.
- **Image gallery** using Flickr originals when available.

### Favorites (`/favorites`)
- Bookmark any launch from list/detail.
- **LocalStorage persistence** via Zustand `persist` middleware.
- Remove/clear favorites.

## Data Layer & API Usage
- `lib/spacex.ts` contains a minimal typed client:
  - `queryLaunches(params)` → POST `/launches/query` with `{ page, limit, sort }` and filters translated into Mongo-like syntax.
  - `getLaunch(id)`, `getRocket(id)`, `getLaunchpad(id)` → GET by ID.
- **Zod** schemas validate responses; types are inferred from them.
- **React Query** handles retries with exponential backoff for 429/5xx.

### Pagination Strategy
- Uses API pagination (`page`, `limit`); **does not** fetch everything client-side.
- `useInfiniteQuery` + `getNextPageParam` (`hasNextPage` / `nextPage` from API response).

## Performance
- Virtualized list via **react-window**.
- Query caching (`staleTime`, `gcTime`) tuned.
- Expensive components are memoized by default due to pure props; can add `memo` where profiling shows benefit.
- Image `next/image` could be used for known domains; raw `<img>` used in gallery due to arbitrary Flickr hosts (allowed via Next image config).

## Accessibility
- Semantic headings/landmarks, `<time>` elements.
- Keyboard-accessible buttons/links, `aria-pressed` on favorite toggle.
- Focus is not stolen; errors have `role="alert"`; forms have labels.
- List virtualization preserves reading order and supports tab navigation.

## Styling
- Tailwind utility classes + a small design system (btn, card, input, badge).
- Dark, high-contrast defaults.

## Optional Bonuses
- `/stats` page with **Recharts** (launches per year + successes).
- Could add **service worker** (workbox/next-pwa) to cache list + detail for offline-first browsing of favorites.
- **SSR/SSG**: could pre-render popular routes. Trade-off: infinite query is client-centric; for SSR you can fetch first page with RSC + hydrate React Query cache.

## Tradeoffs & Next Steps
- **Rate limits**: added retries + backoff; consider request queueing for rapid filters.
- **SEO**: more metadata, Open Graph per launch.
- **Error boundaries**: per-route boundaries for finer control.
- **Testing**: add Vitest/RTL for hooks & components.
- **Maps**: show launchpad on a map (Leaflet) with accessible controls.
- **Compare**: add `/compare?ids=a,b` to compare two launches side-by-side.

## Known Limitations / TODO
- Basic visual design; could add shadcn/ui for richer components.
- No SW (offline) by default.
- Gallery uses `<img>` for simplicity; swap to `next/image` with proper `sizes` if desired.

---

### Project Structure
```
app/
  favorites/page.tsx
  launches/[id]/page.tsx
  layout.tsx
  page.tsx
  stats/page.tsx
components/
  EmptyState.tsx
  ErrorState.tsx
  Filters.tsx
  LaunchCard.tsx
  SkeletonCard.tsx
  StatusBadge.tsx
  VirtualList.tsx
lib/
  favorites.ts
  queryClient.tsx
  spacex.ts
```
