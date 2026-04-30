export interface NamedResource {
  name: string;
  url: string;
}

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: NamedResource[];
}

export interface PokemonType {
  slot: number;
  type: NamedResource;
}

export interface PokemonStat {
  base_stat: number;
  effort: number;
  stat: NamedResource;
}

export interface PokemonAbility {
  ability: NamedResource;
  is_hidden: boolean;
  slot: number;
}

export interface PokemonSprites {
  front_default: string | null;
  other: {
    "official-artwork": {
      front_default: string | null;
    };
  };
}

export interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  base_experience: number;
  types: PokemonType[];
  stats: PokemonStat[];
  abilities: PokemonAbility[];
  sprites: PokemonSprites;
}

export interface TypeListResponse {
  count: number;
  results: NamedResource[];
}

export interface TypeDetail {
  id: number;
  name: string;
  pokemon: Array<{
    pokemon: NamedResource;
    slot: number;
  }>;
}

export interface PokemonSummary {
  name: string;
  id: number;
  imageUrl: string;
  types: string[];
}
