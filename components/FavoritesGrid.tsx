"use client";

import Link from "next/link";
import { useFavoritesStore } from "@/lib/store/favorites";
import { PokemonCard } from "@/components/PokemonCard";
import { PokemonDetailModal } from "@/components/PokemonDetailModal";
import { EmptyState } from "@/components/EmptyState";
import { useState } from "react";

export function FavoritesGrid() {
  const { entries } = useFavoritesStore();
  const [activePokemon, setActivePokemon] = useState<string | null>(null);

  const items = entries();

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4">
        <EmptyState message="You haven't favorited any Pokémon yet." />
        <Link href="/" className="text-indigo-600 hover:underline text-sm">
          Browse Pokémon →
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {items.map(({ id, name }, index) => (
          <PokemonCard
            key={id}
            id={id}
            name={name}
            onClick={() => setActivePokemon(name)}
            index={index}
          />
        ))}
      </div>
      <PokemonDetailModal
        pokemonName={activePokemon}
        onClose={() => setActivePokemon(null)}
      />
    </>
  );
}
