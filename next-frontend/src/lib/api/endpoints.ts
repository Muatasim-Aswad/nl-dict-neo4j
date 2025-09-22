/**
 * API endpoint definitions for the Dutch Dictionary backend
 */

export const endpoints = {
  // Words endpoints
  words: {
    list: "/words",
    detail: (text: string) => `/words/${encodeURIComponent(text)}`,
    create: "/words",
    bulkCreate: "/words/bulk",
    extractFromSentence: "/words/extract-from-sentence",
    relationships: {
      firstDegree: (text: string) =>
        `/words/${encodeURIComponent(text)}/relationships/first-degree`,
      secondDegree: (text: string) =>
        `/words/${encodeURIComponent(text)}/relationships/second-degree`,
    },
    // Future endpoints (to be implemented)
    search: "/words/search",
    random: "/words/random",
  },

  // Verbs endpoints
  verbs: {
    list: "/verbs",
    create: "/verbs",
    bulkCreate: "/verbs/bulk",
    sampleData: "/verbs/sample-data",
  },

  // Nouns endpoints
  nouns: {
    list: "/nouns",
    create: "/nouns",
    bulkCreate: "/nouns/bulk",
    sampleData: "/nouns/sample-data",
  },

  // Adjectives endpoints
  adjectives: {
    list: "/adjectives",
    create: "/adjectives",
    bulkCreate: "/adjectives/bulk",
    sampleData: "/adjectives/sample-data",
  },

  // Adverbs endpoints
  adverbs: {
    list: "/adverbs",
    create: "/adverbs",
    bulkCreate: "/adverbs/bulk",
    sampleData: "/adverbs/sample-data",
  },

  // Phrases endpoints
  phrases: {
    list: "/phrases",
    create: "/phrases",
    bulkCreate: "/phrases/bulk",
    sampleData: "/phrases/sample-data",
  },

  // Sentences endpoints
  sentences: {
    list: "/sentences",
    create: "/sentences",
    bulkCreate: "/sentences/bulk",
    sampleData: "/sentences/sample-data",
  },

  // Statistics endpoints (to be implemented)
  stats: {
    overview: "/stats/overview",
    categories: "/stats/categories",
    recentActivity: "/stats/recent-activity",
  },

  // Categories endpoints (to be implemented)
  categories: {
    list: "/categories",
    byType: (type: string) => `/categories/${type}/words`,
  },

  // Health check
  health: "/health",
} as const;

/**
 * Helper function to build query string from parameters
 */
export function buildQueryString(params: Record<string, unknown>): string {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      if (Array.isArray(value)) {
        value.forEach((item) => searchParams.append(key, String(item)));
      } else {
        searchParams.append(key, String(value));
      }
    }
  });

  const queryString = searchParams.toString();
  return queryString ? `?${queryString}` : "";
}

/**
 * Helper function to build URL with query parameters
 */
export function buildUrl(endpoint: string, params?: Record<string, unknown>): string {
  if (!params) return endpoint;
  return `${endpoint}${buildQueryString(params)}`;
}

/**
 * Type-safe endpoint builder
 */
export type EndpointBuilder<T extends Record<string, unknown>> = {
  [K in keyof T]: T[K] extends (...args: infer P) => string
    ? (...args: P) => string
    : T[K] extends string
      ? string
      : T[K] extends Record<string, unknown>
        ? EndpointBuilder<T[K]>
        : never;
};

// Export type-safe endpoints
export const typedEndpoints: EndpointBuilder<typeof endpoints> = endpoints;
