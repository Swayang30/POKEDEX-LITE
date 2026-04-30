"use client";

import { useState, useCallback } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { usePokemonList, useAllPokemonNames } from "@/lib/api/queries";
import { useTypeFilter } from "@/hooks/useTypeFilter";
import { PokemonCard } from "@/components/PokemonCard";
import { PokemonDetailModal } from "@/components/PokemonDetailModal";
import { SearchBar } from "@/components/SearchBar";
import { TypeFilter } from "@/components/TypeFilter";
import { Pagination } from "@/components/Pagination";
import { GridSkeleton } from "@/components/LoadingSpinner";
import { ErrorState } from "@/components/ErrorState";
import { EmptyState } from "@/components/EmptyState";
import { extractIdFromUrl } from "@/lib/utils/pokemon";
import type { NamedResource } from "@/lib/types/pokemon";

const PAGE_SIZE = 20;

interface PokemonGridProps {
  initialData?: { results: NamedResource[]; count: number };
}

export function PokemonGrid({ initialData }: PokemonGridProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10));
  const activePokemon = searchParams.get("pokemon");

  const [search, setSearch] = useState("");
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);

  const { filteredNames } = useTypeFilter(selectedTypes);

  const { data: allNames } = useAllPokemonNames();

  const isFiltering = search.trim() !== "" || selectedTypes.length > 0;
  const offset = (page - 1) * PAGE_SIZE;

  const { data: pageData, isLoading, isError, refetch } = usePokemonList(
    PAGE_SIZE,
    offset
  );

  const updateUrl = useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [key, val] of Object.entries(updates)) {
        if (val === null) params.delete(key);
        else params.set(key, val);
      }
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [pathname, router, searchParams]
  );

  function handlePageChange(newPage: number) {
    updateUrl({ page: String(newPage), pokemon: null });
  }

  function openModal(name: string) {
    updateUrl({ pokemon: name });
  }

  function closeModal() {
    updateUrl({ pokemon: null });
  }

  // Build filtered list
  let displayItems: NamedResource[] = [];

  if (isFiltering) {
    // Start from all names
    let pool: NamedResource[] = allNames?.results ?? [];

    // Apply type filter
    if (selectedTypes.length > 0 && filteredNames) {
      pool = pool.filter((p) => filteredNames.has(p.name));
    }

    // Apply search filter
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      pool = pool.filter((p) => p.name.includes(q));
    }

    displayItems = pool;
  } else {
    displayItems = pageData?.results ?? initialData?.results ?? [];
  }

  const totalCount = isFiltering
    ? displayItems.length
    : (pageData?.count ?? initialData?.count ?? 0);
  const totalPages = Math.ceil(totalCount / PAGE_SIZE);

  const hasFilters = search.trim() !== "" || selectedTypes.length > 0;

  return (
    <>
      <div className="space-y-4 mb-6">
        <SearchBar value={search} onChange={setSearch} />
        <TypeFilter selected={selectedTypes} onChange={setSelectedTypes} />
      </div>

      {isLoading && !isFiltering && !initialData ? (
        <GridSkeleton />
      ) : isError && !isFiltering ? (
        <ErrorState
          message="Failed to load Pokémon. Check your connection."
          onRetry={() => refetch()}
        />
      ) : displayItems.length === 0 ? (
        <EmptyState
          message={`No Pokémon found${search ? ` for "${search}"` : ""}.`}
          onClear={hasFilters ? () => { setSearch(""); setSelectedTypes([]); } : undefined}
        />
      ) : (
        <AnimatePresence mode="wait">
          <div
            key={`${page}-${search}-${selectedTypes.join(",")}`}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4"
          >
            {displayItems.map((p, i) => {
              const id = extractIdFromUrl(p.url);
              return (
                <PokemonCard
                  key={p.name}
                  id={id}
                  name={p.name}
                  onClick={() => openModal(p.name)}
                  index={i}
                />
              );
            })}
          </div>
        </AnimatePresence>
      )}

      {!isFiltering && (
        <Pagination
          page={page}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}

      <PokemonDetailModal pokemonName={activePokemon} onClose={closeModal} />
    </>
  );
}
