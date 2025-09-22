import {
  useQuery,
  useMutation,
  useQueryClient,
  UseQueryOptions,
  UseMutationOptions,
} from "@tanstack/react-query";
import { apiClient } from "./client";
import { endpoints, buildUrl } from "./endpoints";
import type {
  WordResponse,
  WordWithRelationshipsResponse,
  CreateWordRequest,
  CreateVerbRequest,
  CreateNounRequest,
  CreateAdjectiveRequest,
  CreateAdverbRequest,
  ExtractWordsFromSentenceRequest,
} from "../../types/api";
import type { SearchFilters } from "../../types/common";

// Query keys for consistent caching
export const queryKeys = {
  words: {
    all: ["words"] as const,
    lists: () => [...queryKeys.words.all, "list"] as const,
    list: (filters: SearchFilters) => [...queryKeys.words.lists(), filters] as const,
    details: () => [...queryKeys.words.all, "detail"] as const,
    detail: (text: string) => [...queryKeys.words.details(), text] as const,
    relationships: (text: string, degree: string) =>
      [...queryKeys.words.detail(text), "relationships", degree] as const,
    search: (query: string, filters: SearchFilters) =>
      [...queryKeys.words.all, "search", query, filters] as const,
  },
  verbs: {
    all: ["verbs"] as const,
    lists: () => [...queryKeys.verbs.all, "list"] as const,
    list: (params: Record<string, unknown>) => [...queryKeys.verbs.lists(), params] as const,
  },
  nouns: {
    all: ["nouns"] as const,
    lists: () => [...queryKeys.nouns.all, "list"] as const,
    list: (params: Record<string, unknown>) => [...queryKeys.nouns.lists(), params] as const,
  },
  adjectives: {
    all: ["adjectives"] as const,
    lists: () => [...queryKeys.adjectives.all, "list"] as const,
    list: (params: Record<string, unknown>) => [...queryKeys.adjectives.lists(), params] as const,
  },
  adverbs: {
    all: ["adverbs"] as const,
    lists: () => [...queryKeys.adverbs.all, "list"] as const,
    list: (params: Record<string, unknown>) => [...queryKeys.adverbs.lists(), params] as const,
  },
  phrases: {
    all: ["phrases"] as const,
    lists: () => [...queryKeys.phrases.all, "list"] as const,
    list: (params: Record<string, unknown>) => [...queryKeys.phrases.lists(), params] as const,
  },
  sentences: {
    all: ["sentences"] as const,
    lists: () => [...queryKeys.sentences.all, "list"] as const,
    list: (params: Record<string, unknown>) => [...queryKeys.sentences.lists(), params] as const,
  },
  stats: {
    all: ["stats"] as const,
    overview: () => [...queryKeys.stats.all, "overview"] as const,
    categories: () => [...queryKeys.stats.all, "categories"] as const,
    recentActivity: () => [...queryKeys.stats.all, "recent-activity"] as const,
  },
} as const;

// Types for API responses
interface WordListResponse {
  words: WordResponse[];
  total: number;
  page: number;
  limit: number;
}

interface SearchResponse {
  words: WordResponse[];
  total: number;
  suggestions?: string[];
}

interface StatsResponse {
  totalWords: number;
  categories: Record<string, number>;
  recentActivity: {
    addedToday: number;
    addedThisWeek: number;
    mostViewedWord?: string;
  };
}

// Word queries
export const useWords = (
  filters: SearchFilters & { limit?: number; offset?: number } = {},
  options?: UseQueryOptions<WordListResponse>,
) => {
  const { limit = 20, offset = 0, ...searchFilters } = filters;
  const params = { limit, offset, ...searchFilters };

  return useQuery({
    queryKey: queryKeys.words.list(searchFilters),
    queryFn: () => apiClient.get<WordListResponse>(buildUrl(endpoints.words.list, params)),
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  });
};

export const useWord = (text: string, options?: UseQueryOptions<WordResponse>) => {
  return useQuery({
    queryKey: queryKeys.words.detail(text),
    queryFn: () => apiClient.get<WordResponse>(endpoints.words.detail(text)),
    enabled: !!text,
    staleTime: 10 * 60 * 1000, // 10 minutes
    ...options,
  });
};

export const useWordRelationships = (
  text: string,
  degree: "first" | "second" = "first",
  options?: UseQueryOptions<WordWithRelationshipsResponse>,
) => {
  return useQuery({
    queryKey: queryKeys.words.relationships(text, degree),
    queryFn: () =>
      apiClient.get<WordWithRelationshipsResponse>(
        degree === "first"
          ? endpoints.words.relationships.firstDegree(text)
          : endpoints.words.relationships.secondDegree(text),
      ),
    enabled: !!text,
    staleTime: 10 * 60 * 1000, // 10 minutes
    ...options,
  });
};

// Future: Search hook (when backend endpoint is available)
export const useWordSearch = (
  query: string,
  filters: SearchFilters = {},
  options?: UseQueryOptions<SearchResponse>,
) => {
  const searchParams = { q: query, ...filters };

  return useQuery({
    queryKey: queryKeys.words.search(query, filters),
    queryFn: () => apiClient.get<SearchResponse>(buildUrl(endpoints.words.search, searchParams)),
    enabled: !!query && query.length >= 2,
    staleTime: 2 * 60 * 1000, // 2 minutes
    ...options,
  });
};

// Statistics queries
export const useStats = (options?: UseQueryOptions<StatsResponse>) => {
  return useQuery({
    queryKey: queryKeys.stats.overview(),
    queryFn: () => apiClient.get<StatsResponse>(endpoints.stats.overview),
    staleTime: 15 * 60 * 1000, // 15 minutes
    ...options,
  });
};

// Word mutations
export const useCreateWord = (
  options?: UseMutationOptions<WordResponse, Error, CreateWordRequest>,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (wordData: CreateWordRequest) =>
      apiClient.post<WordResponse>(endpoints.words.create, wordData),
    onSuccess: (data) => {
      // Invalidate word lists to refetch with new data
      queryClient.invalidateQueries({ queryKey: queryKeys.words.lists() });
      // Add the new word to cache
      queryClient.setQueryData(queryKeys.words.detail(data.text), data);
      // Invalidate stats
      queryClient.invalidateQueries({ queryKey: queryKeys.stats.all });
    },
    ...options,
  });
};

export const useCreateMultipleWords = (
  options?: UseMutationOptions<WordResponse[], Error, CreateWordRequest[]>,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (wordsData: CreateWordRequest[]) =>
      apiClient.post<WordResponse[]>(endpoints.words.bulkCreate, wordsData),
    onSuccess: () => {
      // Invalidate all word-related queries
      queryClient.invalidateQueries({ queryKey: queryKeys.words.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.stats.all });
    },
    ...options,
  });
};

// Verb mutations
export const useCreateVerb = (options?: UseMutationOptions<boolean, Error, CreateVerbRequest>) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (verbData: CreateVerbRequest) =>
      apiClient.post<boolean>(endpoints.verbs.create, verbData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.verbs.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.words.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.stats.all });
    },
    ...options,
  });
};

// Similar patterns for other word types...
export const useCreateNoun = (options?: UseMutationOptions<boolean, Error, CreateNounRequest>) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (nounData: CreateNounRequest) =>
      apiClient.post<boolean>(endpoints.nouns.create, nounData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.nouns.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.words.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.stats.all });
    },
    ...options,
  });
};

export const useCreateAdjective = (
  options?: UseMutationOptions<boolean, Error, CreateAdjectiveRequest>,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (adjectiveData: CreateAdjectiveRequest) =>
      apiClient.post<boolean>(endpoints.adjectives.create, adjectiveData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.adjectives.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.words.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.stats.all });
    },
    ...options,
  });
};

export const useCreateAdverb = (
  options?: UseMutationOptions<boolean, Error, CreateAdverbRequest>,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (adverbData: CreateAdverbRequest) =>
      apiClient.post<boolean>(endpoints.adverbs.create, adverbData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.adverbs.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.words.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.stats.all });
    },
    ...options,
  });
};

// Extract words from sentence
export const useExtractWordsFromSentence = (
  options?: UseMutationOptions<WordResponse[], Error, ExtractWordsFromSentenceRequest>,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: ExtractWordsFromSentenceRequest) =>
      apiClient.post<WordResponse[]>(endpoints.words.extractFromSentence, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.words.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.stats.all });
    },
    ...options,
  });
};

// Load sample data
export const useLoadSampleVerbs = (
  options?: UseMutationOptions<{ message: string; count: number }, Error, void>,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () =>
      apiClient.post<{ message: string; count: number }>(endpoints.verbs.sampleData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.verbs.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.words.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.stats.all });
    },
    ...options,
  });
};
