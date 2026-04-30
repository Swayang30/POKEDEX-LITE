"use client";

import { useQueries } from "@tanstack/react-query";
import { fetchTypeDetail } from "@/lib/api/pokeapi";

const MINUTE = 60 * 1000;

export function useTypeFilter(selectedTypes: string[]) {
  const queries = useQueries({
    queries: selectedTypes.map((typeName) => ({
      queryKey: ["type-detail", typeName],
      queryFn: () => fetchTypeDetail(typeName),
      staleTime: 60 * MINUTE,
    })),
  });

  const isLoadingTypes = queries.some((q) => q.isLoading);

  let filteredNames: Set<string> | null = null;
  if (selectedTypes.length > 0 && !isLoadingTypes) {
    filteredNames = new Set<string>();
    for (const q of queries) {
      if (q.data) {
        for (const entry of q.data.pokemon) {
          filteredNames.add(entry.pokemon.name);
        }
      }
    }
  }

  return { filteredNames, isLoadingTypes };
}
