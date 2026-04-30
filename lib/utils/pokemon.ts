export function extractIdFromUrl(url: string): number {
  const parts = url.replace(/\/$/, "").split("/");
  return parseInt(parts[parts.length - 1], 10);
}

export function formatPokemonId(id: number): string {
  return `#${String(id).padStart(4, "0")}`;
}

export function formatName(name: string): string {
  return name
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function getOfficialArtworkUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

export function heightInMeters(decimeters: number): string {
  return (decimeters / 10).toFixed(1) + " m";
}

export function weightInKg(hectograms: number): string {
  return (hectograms / 10).toFixed(1) + " kg";
}

export const TYPE_COLORS: Record<string, string> = {
  normal: "bg-stone-400 text-white",
  fire: "bg-orange-500 text-white",
  water: "bg-blue-500 text-white",
  electric: "bg-yellow-400 text-black",
  grass: "bg-green-500 text-white",
  ice: "bg-cyan-300 text-black",
  fighting: "bg-red-700 text-white",
  poison: "bg-purple-500 text-white",
  ground: "bg-amber-600 text-white",
  flying: "bg-indigo-400 text-white",
  psychic: "bg-pink-500 text-white",
  bug: "bg-lime-600 text-white",
  rock: "bg-yellow-700 text-white",
  ghost: "bg-purple-800 text-white",
  dragon: "bg-violet-700 text-white",
  dark: "bg-stone-700 text-white",
  steel: "bg-slate-400 text-white",
  fairy: "bg-pink-300 text-black",
  stellar: "bg-sky-500 text-white",
  unknown: "bg-gray-400 text-white",
};

export function getTypeColor(type: string): string {
  return TYPE_COLORS[type.toLowerCase()] ?? "bg-gray-400 text-white";
}

export const STAT_COLORS: Record<string, string> = {
  hp: "bg-red-500",
  attack: "bg-orange-500",
  defense: "bg-yellow-500",
  "special-attack": "bg-blue-500",
  "special-defense": "bg-green-500",
  speed: "bg-pink-500",
};

export function getStatColor(stat: string): string {
  return STAT_COLORS[stat] ?? "bg-gray-400";
}

export function getStatLabel(stat: string): string {
  const labels: Record<string, string> = {
    hp: "HP",
    attack: "ATK",
    defense: "DEF",
    "special-attack": "Sp.ATK",
    "special-defense": "Sp.DEF",
    speed: "SPD",
  };
  return labels[stat] ?? stat;
}
