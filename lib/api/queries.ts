"use client";

import { useQuery } from "@tanstack/react-query";
import {
  fetchPokemon,
  fetchPokemonList,
  fetchAllPokemonNames,
  fetchTypeList,
  fetchTypeDetail,
} from "@/lib/api/pokeapi";

const MINUTE = 60 * 1000;

export function usePokemonList(limit: number, offset: number) {
  return useQuery({
    queryKey: ["pokemon-list", limit, offset],
    queryFn: () => fetchPokemonList(limit, offset),
    staleTime: 5 * MINUTE,
  });
}

export function usePokemon(nameOrId: string | number | null) {
  return useQuery({
    queryKey: ["pokemon", nameOrId],
    queryFn: () => fetchPokemon(nameOrId!),
    staleTime: 10 * MINUTE,
    enabled: nameOrId !== null,
  });
}

export function useAllPokemonNames() {
  return useQuery({
    queryKey: ["all-pokemon-names"],
    queryFn: fetchAllPokemonNames,
    staleTime: Infinity,
    gcTime: Infinity,
  });
}

export function useTypeList() {
  return useQuery({
    queryKey: ["type-list"],
    queryFn: fetchTypeList,
    staleTime: Infinity,
    gcTime: Infinity,
  });
}

export function useTypeDetail(typeName: string | null) {
  return useQuery({
    queryKey: ["type-detail", typeName],
    queryFn: () => fetchTypeDetail(typeName!),
    staleTime: 60 * MINUTE,
    enabled: typeName !== null,
  });
}
