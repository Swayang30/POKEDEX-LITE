import type { Metadata } from "next";
import { FavoritesGrid } from "@/components/FavoritesGrid";

export const metadata: Metadata = {
  title: "My Favorites — Pokédex Lite",
  description: "Your favorited Pokémon collection.",
};

export default function FavoritesPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">My Favorites</h1>
      <p className="text-muted-foreground mb-8">
        Pokémon you&apos;ve saved — persisted in your browser.
      </p>
      <FavoritesGrid />
    </div>
  );
}
