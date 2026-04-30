import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { fetchPokemon } from "@/lib/api/pokeapi";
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
import { FavoriteButton } from "@/components/FavoriteButton";

interface Props {
  params: Promise<{ name: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await params;
  try {
    const pokemon = await fetchPokemon(name);
    const title = `${formatName(pokemon.name)} — Pokédex Lite`;
    const imageUrl = getOfficialArtworkUrl(pokemon.id);
    return {
      title,
      description: `${formatName(pokemon.name)} (${formatPokemonId(pokemon.id)}) — types, stats, abilities and more.`,
      openGraph: { title, images: [imageUrl] },
    };
  } catch {
    return { title: "Pokémon not found — Pokédex Lite" };
  }
}

export default async function PokemonDetailPage({ params }: Props) {
  const { name } = await params;
  let pokemon;
  try {
    pokemon = await fetchPokemon(name);
  } catch {
    notFound();
  }

  const imageUrl = getOfficialArtworkUrl(pokemon.id);

  return (
    <div className="max-w-2xl mx-auto">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground text-sm mb-6 transition-colors"
      >
        <ChevronLeft className="h-4 w-4" />
        Back to Pokédex
      </Link>

      <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-lg">
        {/* Hero */}
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 p-8 flex flex-col items-center">
          <div className="relative w-56 h-56">
            <Image
              src={imageUrl}
              alt={formatName(pokemon.name)}
              fill
              sizes="224px"
              className="object-contain drop-shadow-2xl"
              priority
            />
          </div>
        </div>

        {/* Info */}
        <div className="p-6 space-y-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-mono text-muted-foreground">
                {formatPokemonId(pokemon.id)}
              </p>
              <h1 className="text-3xl font-bold mt-1">{formatName(pokemon.name)}</h1>
              <div className="flex flex-wrap gap-2 mt-3">
                {pokemon.types.map(({ type }) => (
                  <span
                    key={type.name}
                    className={`text-xs font-bold uppercase px-3 py-1 rounded-full ${getTypeColor(type.name)}`}
                  >
                    {type.name}
                  </span>
                ))}
              </div>
            </div>
            <FavoriteButton pokemonId={pokemon.id} pokemonName={pokemon.name} />
          </div>

          {/* Physical */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-muted rounded-xl p-3 text-center">
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Height</p>
              <p className="font-semibold">{heightInMeters(pokemon.height)}</p>
            </div>
            <div className="bg-muted rounded-xl p-3 text-center">
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Weight</p>
              <p className="font-semibold">{weightInKg(pokemon.weight)}</p>
            </div>
          </div>

          {/* Abilities */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-2">
              Abilities
            </h2>
            <div className="flex flex-wrap gap-2">
              {pokemon.abilities.map(({ ability, is_hidden }) => (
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
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-3">
              Base Stats
            </h2>
            <div className="space-y-2">
              {pokemon.stats.map(({ stat, base_stat }) => (
                <div key={stat.name} className="flex items-center gap-3">
                  <span className="text-xs font-bold text-muted-foreground w-16 shrink-0">
                    {getStatLabel(stat.name)}
                  </span>
                  <span className="text-sm font-semibold w-8 text-right shrink-0">
                    {base_stat}
                  </span>
                  <div className="flex-1 bg-muted rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${getStatColor(stat.name)}`}
                      style={{ width: `${Math.min((base_stat / 255) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
