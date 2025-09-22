/**
 * Application constants and configuration
 */

// API Configuration
export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001",
  TIMEOUT: 10000,
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000,
} as const;

// Pagination defaults
export const PAGINATION = {
  DEFAULT_LIMIT: 20,
  MAX_LIMIT: 100,
  MIN_LIMIT: 5,
} as const;

// Search configuration
export const SEARCH = {
  MIN_QUERY_LENGTH: 2,
  MAX_QUERY_LENGTH: 100,
  DEBOUNCE_DELAY: 300,
  SUGGESTIONS_LIMIT: 5,
  RESULTS_LIMIT: 20,
} as const;

// Word categories with metadata
export const WORD_CATEGORIES = {
  verbs: {
    label: "Verbs",
    description: "Action words and doing words",
    icon: "🏃",
    color: "blue",
    examples: ["lopen", "zijn", "hebben"],
  },
  nouns: {
    label: "Nouns",
    description: "People, places, and things",
    icon: "📝",
    color: "green",
    examples: ["huis", "auto", "boom"],
  },
  adjectives: {
    label: "Adjectives",
    description: "Describing words",
    icon: "🎨",
    color: "purple",
    examples: ["groot", "mooi", "oud"],
  },
  adverbs: {
    label: "Adverbs",
    description: "Words that modify verbs, adjectives, or other adverbs",
    icon: "⚡",
    color: "orange",
    examples: ["snel", "goed", "vaak"],
  },
  phrases: {
    label: "Phrases",
    description: "Common expressions and phrases",
    icon: "💬",
    color: "pink",
    examples: ["goedemorgen", "tot ziens"],
  },
  sentences: {
    label: "Sentences",
    description: "Complete sentences and examples",
    icon: "📄",
    color: "indigo",
    examples: ["Hoe gaat het?", "Ik hou van je"],
  },
} as const;

// Relationship categories for grouping
export const RELATIONSHIP_CATEGORIES = {
  semantic: {
    label: "Meaning",
    description: "Words with similar or related meanings",
    types: ["SYNONYM_OF", "ANTONYM_OF", "RELATED_TO", "HYPONYM_OF", "MERONYM_OF"],
  },
  morphological: {
    label: "Word Formation",
    description: "How words are formed and related",
    types: ["HAS_ROOT", "DERIVED_FROM", "INFLECTION_OF", "COMPOUND_WITH"],
  },
  grammatical: {
    label: "Grammar",
    description: "Grammatical forms and conjugations",
    types: ["COMPARATIVE_OF", "SUPERLATIVE_OF", "PLURAL_OF", "DIMINUTIVE_OF"],
  },
  register: {
    label: "Style",
    description: "Formal, informal, and stylistic variations",
    types: ["INFORMAL_OF", "ARCHAIC_OF", "SLANG_OF", "REGIONAL_OF"],
  },
} as const;

// Articles
export const DUTCH_ARTICLES = {
  de: {
    label: "de",
    description: "Common gender article",
    usage: "Used with common gender nouns",
  },
  het: {
    label: "het",
    description: "Neuter gender article",
    usage: "Used with neuter gender nouns",
  },
} as const;

// Common Dutch word forms
export const DUTCH_FORMS = {
  // Verb forms
  infinitive: "Infinitive (basic form)",
  "present singular first": "Present tense - I",
  "present singular second": "Present tense - you (informal)",
  "present singular third": "Present tense - he/she/it",
  "present plural": "Present tense - we/you/they",
  "past singular": "Past tense - singular",
  "past plural": "Past tense - plural",
  "past participle": "Past participle",
  "present participle": "Present participle",

  // Noun forms
  singular: "Singular form",
  plural: "Plural form",
  diminutive: "Diminutive form",
  genitive: "Genitive case",

  // Adjective/Adverb forms
  base: "Base form",
  comparative: "Comparative form",
  superlative: "Superlative form",
} as const;

// UI Configuration
export const UI = {
  // Animation durations (in milliseconds)
  ANIMATION_DURATION: {
    FAST: 150,
    NORMAL: 300,
    SLOW: 500,
  },

  // Breakpoints (matching Tailwind defaults)
  BREAKPOINTS: {
    SM: 640,
    MD: 768,
    LG: 1024,
    XL: 1280,
    "2XL": 1536,
  },

  // Z-index layers
  Z_INDEX: {
    DROPDOWN: 50,
    OVERLAY: 100,
    MODAL: 200,
    TOAST: 300,
    TOOLTIP: 400,
  },
} as const;

// Local storage keys
export const STORAGE_KEYS = {
  THEME: "dutch-dictionary-theme",
  RECENT_SEARCHES: "dutch-dictionary-recent-searches",
  USER_PREFERENCES: "dutch-dictionary-preferences",
  SEARCH_FILTERS: "dutch-dictionary-search-filters",
  DRAFT_WORDS: "dutch-dictionary-draft-words",
} as const;

// Error messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: "Unable to connect to the server. Please check your internet connection.",
  NOT_FOUND: "The requested word was not found.",
  VALIDATION_ERROR: "Please check your input and try again.",
  UNKNOWN_ERROR: "An unexpected error occurred. Please try again later.",
  SEARCH_FAILED: "Search failed. Please try again.",
  LOAD_FAILED: "Failed to load content. Please refresh the page.",
} as const;

// Success messages
export const SUCCESS_MESSAGES = {
  WORD_CREATED: "Word successfully added to the dictionary!",
  WORD_UPDATED: "Word successfully updated!",
  WORD_DELETED: "Word successfully removed from the dictionary.",
  SEARCH_COMPLETED: "Search completed successfully.",
  DATA_EXPORTED: "Data exported successfully.",
} as const;

// Feature flags (for gradual rollout of new features)
export const FEATURES = {
  DARK_MODE: true,
  ADVANCED_SEARCH: true,
  WORD_RELATIONSHIPS: true,
  BULK_IMPORT: true,
  PRONUNCIATION: false, // Not implemented yet
  AUDIO_PLAYBACK: false, // Not implemented yet
  USER_ACCOUNTS: false, // Future feature
  COMMUNITY_FEATURES: false, // Future feature
} as const;

// External links
export const EXTERNAL_LINKS = {
  GITHUB_REPO: "https://github.com/your-org/dutch-dictionary",
  DOCUMENTATION: "https://docs.dutch-dictionary.app",
  SUPPORT: "https://support.dutch-dictionary.app",
  PRIVACY_POLICY: "https://dutch-dictionary.app/privacy",
  TERMS_OF_SERVICE: "https://dutch-dictionary.app/terms",
} as const;
