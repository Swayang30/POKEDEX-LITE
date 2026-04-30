import { Suspense } from "react";
import { fetchPokemonList } from "@/lib/api/pokeapi";
import { PokemonGrid } from "@/components/PokemonGrid";
import { GridSkeleton } from "@/components/LoadingSpinner";

export const metadata = {
  title: "Pokédex Lite — Browse all Pokémon",
  description: "Search and filter all Pokémon with stats, types, and favorites.",
};

export default async function HomePage() {
  // SSR: prefetch first page so it appears in the HTML source
  const initialData = await fetchPokemonList(20, 0).catch(() => null);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Pokédex Lite</h1>
      <p className="text-muted-foreground mb-8">
        {initialData ? `${initialData.count.toLocaleString()} Pokémon` : "Browse all Pokémon"} — search, filter by type, and save your favorites.
      </p>

      <Suspense fallback={<GridSkeleton />}>
        <PokemonGrid initialData={initialData ?? undefined} />
      </Suspense>
    </div>
  );
}
