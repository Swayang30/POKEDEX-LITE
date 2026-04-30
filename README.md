# Pokédex Lite

A production-quality Pokémon browser built with Next.js 14+. Search, filter by type, favorite your picks, and explore detailed stats — all with a polished, fully responsive UI.

**Live demo:** _(add your Vercel URL after deployment)_

---

## Features

### Mandatory
- [x] Responsive Pokémon grid (2/3/4/5/6 columns across breakpoints)
- [x] Pokémon cards with official artwork, ID, type badges, and favorite toggle
- [x] Debounced full-namespace search (searches all ~1,300 Pokémon, not just the current page)
- [x] Multi-select type filter with 18 type chips (OR logic — a Pokémon matches if it has any selected type)
- [x] URL-synced pagination (`?page=3`) with Prev/Next controls
- [x] Favorites persisted to `localStorage` via Zustand `persist` middleware
- [x] `/favorites` route for favorited Pokémon
- [x] Favorites count badge in the navbar
- [x] Detail modal with stats bars, abilities, height/weight, and favorite toggle
- [x] Deep-linkable modal (`?pokemon=pikachu`)
- [x] Loading skeletons, error states with retry, empty states for every async surface

### Bonus
- [x] GitHub OAuth via NextAuth.js v5 (sign in / sign out in navbar)
- [x] Framer Motion animations — card entrance stagger, hover lift, modal scale, stat bar fill, heart bounce
- [x] Server-Side Rendering — home page and `/pokemon/[name]` are SSR'd; React Query takes over after hydration
- [x] SEO metadata and Open Graph images on detail pages
- [x] `prefers-reduced-motion` respected globally via CSS

---

## Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | Next.js 14+ (App Router) | SSR, file-based routing, zero-config Vercel deploy |
| Language | TypeScript (strict) | Catches bugs at compile time, better IDE support |
| Styling | Tailwind CSS + custom shadcn/ui primitives | Utility-first, consistent design system, accessible |
| Data fetching | TanStack Query v5 | Caching, deduplication, stale-while-revalidate |
| State | Zustand + `persist` middleware | Tiny, ergonomic, syncs to localStorage automatically |
| Animations | Framer Motion | Declarative, respects reduced-motion |
| Auth | NextAuth.js v5 (Auth.js) | Industry standard, minimal config |
| Icons | lucide-react | Clean, consistent icon set |

---

## Local Setup

```bash
git clone <repo-url>
cd pokedex-lite
npm install
cp .env.example .env.local   # fill in values if using GitHub OAuth
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### GitHub OAuth (optional)

1. Go to **GitHub → Settings → Developer settings → OAuth Apps → New OAuth App**
2. Set Homepage URL to `http://localhost:3000`
3. Set Callback URL to `http://localhost:3000/api/auth/callback/github`
4. Copy the Client ID and generate a Client Secret
5. Generate an `AUTH_SECRET` with `npx auth secret`
6. Fill `.env.local`:

```env
AUTH_SECRET=...
AUTH_GITHUB_ID=...
AUTH_GITHUB_SECRET=...
```

Auth is decorative — favorites and browsing work without signing in.

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

---

## Project Structure

```
app/
  layout.tsx              # Root layout — providers, navbar, SSR auth session
  page.tsx                # Home — SSR first page, hands off to React Query
  favorites/page.tsx      # Favorites view
  pokemon/[name]/page.tsx # SSR Pokémon detail page (SEO-friendly)
  api/auth/[...nextauth]/ # NextAuth handler
components/
  PokemonCard.tsx         # Card with self-fetched type data
  PokemonGrid.tsx         # Grid with search/filter/pagination orchestration
  PokemonDetailModal.tsx  # shadcn Dialog with full Pokémon details
  SearchBar.tsx           # Debounced search input
  TypeFilter.tsx          # Multi-select type chip filter
  Pagination.tsx          # Page controls
  FavoriteButton.tsx      # Heart toggle with Zustand + animation
  Navbar.tsx              # Sticky nav with favorites badge + auth
  ui/                     # button.tsx, dialog.tsx (shadcn/ui primitives)
lib/
  api/pokeapi.ts          # Typed fetch wrappers for PokéAPI
  api/queries.ts          # React Query hooks
  store/favorites.ts      # Zustand favorites store with custom serializer
  types/pokemon.ts        # TypeScript interfaces for all API responses
  utils/pokemon.ts        # formatName, getTypeColor, stat helpers, etc.
  auth.ts                 # NextAuth config
providers/
  QueryProvider.tsx       # React Query client provider
hooks/
  useTypeFilter.ts        # Parallel type-detail queries → filtered name Set
```

---

## Architecture Decisions

### Client-side search
PokéAPI has no name-search endpoint. The solution: fetch the full Pokémon name index (`?limit=1500`) once on the client, cache it indefinitely in React Query, and filter locally by substring match. Individual Pokémon details are then fetched only for the visible results. This keeps the search instant after the first load.

### Favorites persistence
Zustand's `persist` middleware syncs the favorites `Map<id, name>` to `localStorage` automatically on every mutation. A custom `storage` adapter handles serialization/deserialization between `Map` (runtime) and a plain array of tuples (JSON). Storage key: `pokedex-lite-favorites`.

### SSR + React Query coexistence
The home page (`app/page.tsx`) is an async Server Component that fetches the first 20 Pokémon from PokéAPI before rendering. The HTML includes the initial grid data. On the client, `PokemonGrid` initializes with that data (`initialData` prop) so the first paint requires no network request. React Query then takes over for pagination, search, and type-filter fetches.

---

## Challenges & Solutions

1. **No search endpoint in PokéAPI** — Solved by caching the full 1,300-entry name index indefinitely and filtering client-side. Only the visible page's individual Pokémon are fetched individually via React Query (cached by name, deduplicated).

2. **Type filter performance** — Each selected type requires a separate API call (e.g., `/type/fire`). Used `useQueries` to run them in parallel, then merged the result sets into a single `Set<name>` for O(1) membership checks during render. Types are cached for 1 hour.

3. **Modal accessibility / focus trap** — Radix UI's `Dialog.Content` handles focus trapping and `aria-modal` automatically. `body` scroll lock is managed by Radix. ESC key and backdrop click close the modal. The close button has an explicit `aria-label`.

4. **Favorites with IDs vs names** — The PokéAPI list endpoint returns names, not IDs. The favorites store was updated to hold `Map<id, name>` so the favorites page can render cards by name (enabling type fetches) without a secondary ID→name lookup.

---

## Future Improvements

- Evolution chain viewer in the detail modal
- Pokémon comparison side-by-side
- Sort by stat (Attack, Speed, etc.)
- "Infinite scroll" mode as an alternative to pagination
- Pokémon cries (audio) via PokéAPI's sound endpoint
- Dark mode toggle (currently follows system preference)

---
