import { create } from "zustand";
import { persist } from "zustand/middleware";

interface FavoriteEntry {
  id: number;
  name: string;
}

interface FavoritesStore {
  favorites: Map<number, string>;
  toggle: (id: number, name: string) => void;
  isFavorite: (id: number) => boolean;
  count: number;
  entries: () => FavoriteEntry[];
}

export const useFavoritesStore = create<FavoritesStore>()(
  persist(
    (set, get) => ({
      favorites: new Map<number, string>(),
      count: 0,
      toggle(id: number, name: string) {
        set((state) => {
          const next = new Map(state.favorites);
          if (next.has(id)) {
            next.delete(id);
          } else {
            next.set(id, name);
          }
          return { favorites: next, count: next.size };
        });
      },
      isFavorite(id: number) {
        return get().favorites.has(id);
      },
      entries() {
        return Array.from(get().favorites.entries()).map(([id, name]) => ({
          id,
          name,
        }));
      },
    }),
    {
      name: "pokedex-lite-favorites",
      storage: {
        getItem(name) {
          const str = localStorage.getItem(name);
          if (!str) return null;
          const parsed = JSON.parse(str) as {
            state: { favorites: [number, string][]; count: number };
          };
          return {
            state: {
              favorites: new Map<number, string>(parsed.state.favorites),
              count: parsed.state.count,
            },
          };
        },
        setItem(name, value) {
          const serialized = {
            state: {
              favorites: Array.from(value.state.favorites.entries()),
              count: value.state.count,
            },
          };
          localStorage.setItem(name, JSON.stringify(serialized));
        },
        removeItem(name) {
          localStorage.removeItem(name);
        },
      },
    }
  )
);
