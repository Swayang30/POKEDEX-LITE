import type {
  Pokemon,
  PokemonListResponse,
  TypeListResponse,
  TypeDetail,
} from "@/lib/types/pokemon";

const BASE_URL = "https://pokeapi.co/api/v2";

async function apiFetch<T>(url: string): Promise<T> {
  const res = await fetch(url, { next: { revalidate: 3600 } });
  if (!res.ok) {
    throw new Error(`PokéAPI error: ${res.status} ${res.statusText}`);
  }
  return res.json() as Promise<T>;
}

export async function fetchPokemonList(
  limit = 20,
  offset = 0
): Promise<PokemonListResponse> {
  return apiFetch<PokemonListResponse>(
    `${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`
  );
}

export async function fetchPokemon(nameOrId: string | number): Promise<Pokemon> {
  return apiFetch<Pokemon>(`${BASE_URL}/pokemon/${nameOrId}`);
}

export async function fetchAllPokemonNames(): Promise<PokemonListResponse> {
  return apiFetch<PokemonListResponse>(`${BASE_URL}/pokemon?limit=1500`);
}

export async function fetchTypeList(): Promise<TypeListResponse> {
  return apiFetch<TypeListResponse>(`${BASE_URL}/type`);
}

export async function fetchTypeDetail(typeName: string): Promise<TypeDetail> {
  return apiFetch<TypeDetail>(`${BASE_URL}/type/${typeName}`);
}
