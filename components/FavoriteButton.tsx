"use client";

import { Heart } from "lucide-react";
import { motion } from "framer-motion";
import { useFavoritesStore } from "@/lib/store/favorites";
import { cn } from "@/lib/utils/cn";

interface FavoriteButtonProps {
  pokemonId: number;
  pokemonName: string;
  className?: string;
}

export function FavoriteButton({ pokemonId, pokemonName, className }: FavoriteButtonProps) {
  const { toggle, isFavorite } = useFavoritesStore();
  const favorited = isFavorite(pokemonId);

  return (
    <motion.button
      aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
      onClick={(e) => {
        e.stopPropagation();
        toggle(pokemonId, pokemonName);
      }}
      className={cn(
        "p-2 rounded-full transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center",
        favorited
          ? "text-red-500 bg-red-50 hover:bg-red-100 dark:bg-red-950/30"
          : "text-muted-foreground bg-muted/50 hover:bg-muted hover:text-red-400",
        className
      )}
      whileTap={{ scale: 1.4 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      <Heart
        className="h-5 w-5"
        fill={favorited ? "currentColor" : "none"}
        strokeWidth={2}
      />
    </motion.button>
  );
}
