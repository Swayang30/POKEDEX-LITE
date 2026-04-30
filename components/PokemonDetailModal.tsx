"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { usePokemon } from "@/lib/api/queries";
import { FavoriteButton } from "@/components/FavoriteButton";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { ErrorState } from "@/components/ErrorState";
import {
  formatPokemonId,
  formatName,
  getTypeColor,
  getOfficialArtworkUrl,
  heightInMeters,
  weightInKg,
  getStatColor,
  getStatLabel,
} from "@/lib/utils/pokemon";

interface PokemonDetailModalProps {
  pokemonName: string | null;
  onClose: () => void;
}

export function PokemonDetailModal({ pokemonName, onClose }: PokemonDetailModalProps) {
  const { data, isLoading, isError, refetch } = usePokemon(pokemonName);

  return (
    <Dialog open={!!pokemonName} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="w-[calc(100%-2rem)] sm:max-w-2xl">
        <AnimatePresence mode="wait">
          {isLoading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center justify-center py-32"
            >
              <LoadingSpinner size="lg" />
            </motion.div>
          )}

          {isError && (
            <motion.div
              key="error"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-16"
            >
              <ErrorState
                message="Failed to load Pokémon details."
                onRetry={() => refetch()}
              />
            </motion.div>
          )}

          {data && (
            <motion.div
              key={data.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              {/* Header image area */}
              <div className="relative bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 rounded-t-2xl p-6 pb-0">
                <div className="absolute top-4 right-12">
                  <FavoriteButton pokemonId={data.id} pokemonName={data.name} />
                </div>
                <div className="relative w-48 h-48 mx-auto">
                  <Image
                    src={getOfficialArtworkUrl(data.id)}
                    alt={formatName(data.name)}
                    fill
                    sizes="192px"
                    className="object-contain drop-shadow-xl"
                    priority
                  />
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6">
                <DialogHeader>
                  <span className="text-xs font-mono text-muted-foreground">
                    {formatPokemonId(data.id)}
                  </span>
                  <DialogTitle className="text-3xl font-bold mt-1">
                    {formatName(data.name)}
                  </DialogTitle>
                  <DialogDescription asChild>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {data.types.map(({ type }) => (
                        <span
                          key={type.name}
                          className={`text-xs font-bold uppercase px-3 py-1 rounded-full ${getTypeColor(type.name)}`}
                        >
                          {type.name}
                        </span>
                      ))}
                    </div>
                  </DialogDescription>
                </DialogHeader>

                {/* Physical info */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-muted rounded-xl p-3 text-center">
                    <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Height</p>
                    <p className="font-semibold">{heightInMeters(data.height)}</p>
                  </div>
                  <div className="bg-muted rounded-xl p-3 text-center">
                    <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Weight</p>
                    <p className="font-semibold">{weightInKg(data.weight)}</p>
                  </div>
                </div>

                {/* Abilities */}
                <div>
                  <h4 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-2">
                    Abilities
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {data.abilities.map(({ ability, is_hidden }) => (
                      <span
                        key={ability.name}
                        className="text-sm px-3 py-1 rounded-full border border-border bg-muted"
                      >
                        {formatName(ability.name)}
                        {is_hidden && (
                          <span className="ml-1 text-xs text-muted-foreground">(Hidden)</span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div>
                  <h4 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-3">
                    Base Stats
                  </h4>
                  <div className="space-y-2">
                    {data.stats.map(({ stat, base_stat }) => (
                      <div key={stat.name} className="flex items-center gap-3">
                        <span className="text-xs font-bold text-muted-foreground w-16 shrink-0">
                          {getStatLabel(stat.name)}
                        </span>
                        <span className="text-sm font-semibold w-8 text-right shrink-0">
                          {base_stat}
                        </span>
                        <div className="flex-1 bg-muted rounded-full h-2 overflow-hidden">
                          <motion.div
                            className={`h-full rounded-full ${getStatColor(stat.name)}`}
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.min((base_stat / 255) * 100, 100)}%` }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
