import { useState, useCallback } from "react";
import { useDebounce } from "./useDebounce";
// import { useWordSearch } from '../api/queries'
import type { SearchFilters } from "../../types/common";
import type { WordResponse } from "../../types/api";
import { SEARCH } from "../utils/constants";

interface UseSearchOptions {
  debounceDelay?: number;
  minQueryLength?: number;
  initialFilters?: SearchFilters;
}

interface UseSearchReturn {
  query: string;
  setQuery: (query: string) => void;
  filters: SearchFilters;
  setFilters: (filters: SearchFilters | ((prev: SearchFilters) => SearchFilters)) => void;
  results: WordResponse[];
  isLoading: boolean;
  error: Error | null;
  total: number;
  hasMore: boolean;
  clearSearch: () => void;
  isSearching: boolean;
}

/**
 * Custom hook for managing search state and API calls
 */
export function useSearch(options: UseSearchOptions = {}): UseSearchReturn {
  const {
    debounceDelay = SEARCH.DEBOUNCE_DELAY,
    minQueryLength = SEARCH.MIN_QUERY_LENGTH,
    initialFilters = {},
  } = options;

  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<SearchFilters>(initialFilters);

  // Debounce the search query to reduce API calls
  const debouncedQuery = useDebounce(query, debounceDelay);

  // TODO: Enable when backend search endpoint is available
  // const {
  //   data: searchData,
  //   isLoading,
  //   error,
  // } = useWordSearch(debouncedQuery, filters, {
  //   enabled: debouncedQuery.length >= minQueryLength,
  // })

  // Temporary mock data until backend endpoint is available
  const searchData: { words: WordResponse[]; total: number } | undefined = undefined;
  const isLoading = false;
  const error = null;

  // Clear search state
  const clearSearch = useCallback(() => {
    setQuery("");
    setFilters(initialFilters);
  }, [initialFilters]);

  // Determine if we're actively searching
  const isSearching = query.length >= minQueryLength && isLoading;

  return {
    query,
    setQuery,
    filters,
    setFilters,
    results: searchData?.words || [],
    isLoading,
    error,
    total: searchData?.total || 0,
    hasMore: false, // TODO: Implement pagination
    clearSearch,
    isSearching,
  };
}
