"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { usePokemon } from "@/lib/api/queries";
import {
  formatPokemonId,
  formatName,
  getTypeColor,
  getOfficialArtworkUrl,
} from "@/lib/utils/pokemon";
import { FavoriteButton } from "@/components/FavoriteButton";

interface PokemonCardProps {
  id: number;
  name: string;
  onClick: () => void;
  index?: number;
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: Math.min(i * 0.04, 0.6), duration: 0.3, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

export function PokemonCard({ id, name, onClick, index = 0 }: PokemonCardProps) {
  // name may be a numeric string (from favorites by ID); API accepts both
  const { data } = usePokemon(name);
  const imageUrl = getOfficialArtworkUrl(id);
  const displayName = data?.name ?? name;
  const types = data?.types.map((t) => t.type.name) ?? [];

  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="relative rounded-2xl border border-border bg-card cursor-pointer group shadow-sm hover:shadow-md transition-shadow overflow-hidden"
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${formatName(displayName)}`}
      onKeyDown={(e) => e.key === "Enter" && onClick()}
    >
      <div className="absolute top-2 right-2 z-10">
        <FavoriteButton pokemonId={id} pokemonName={displayName} />
      </div>

      <div className="p-4 pb-2">
        <span className="text-xs font-mono text-muted-foreground">
          {formatPokemonId(id)}
        </span>
        <div className="w-full aspect-square relative mt-1">
          <Image
            src={imageUrl}
            alt={formatName(displayName)}
            fill
            sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 16vw"
            className="object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-300"
            priority={index < 6}
          />
        </div>
      </div>

      <div className="px-4 pb-4">
        <h3 className="font-semibold text-sm truncate mb-2">{formatName(displayName)}</h3>
        <div className="flex flex-wrap gap-1 min-h-[20px]">
          {types.length === 0 ? (
            <div className="h-5 w-16 bg-muted rounded-full animate-pulse" />
          ) : (
            types.map((type) => (
              <span
                key={type}
                className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${getTypeColor(type)}`}
              >
                {type}
              </span>
            ))
          )}
        </div>
      </div>
    </motion.div>
  );
}
