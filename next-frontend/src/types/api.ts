// Backend API types - matching the NestJS backend models

export type Form =
  | "noun"
  | "verb"
  | "adjective"
  | "adverb"
  | "pronoun"
  | "preposition"
  | "conjunction"
  | "interjection"
  | "article"
  | "numeral";

export type VerbTypes =
  | "imperative"
  | "infinitive"
  | "present singular first"
  | "present singular second"
  | "present singular third"
  | "present plural"
  | "past singular"
  | "past plural"
  | "past participle"
  | "present participle"
  | "present subjunctive"
  | "past subjunctive";

export type NounTypes = "singular" | "plural" | "diminutive" | "genitive";

export type AdjectiveTypes =
  | "base"
  | "comparative"
  | "superlative"
  | "base inflected"
  | "comparative inflected"
  | "superlative inflected";

export type AdverbTypes = "base" | "comparative" | "superlative";

export type Article = "de" | "het";

export type RelationshipTypes =
  // Semantic relationships
  | "SYNONYM_OF"
  | "ANTONYM_OF"
  | "RELATED_TO"
  | "HYPONYM_OF"
  | "MERONYM_OF"
  | "BELONGS_TO_FIELD"
  // Phrase and sentence relationships
  | "CONSIST_OF"
  | "EXAMPLE_OF"
  // Register relationships
  | "INFORMAL_OF"
  | "ARCHAIC_OF"
  | "SLANG_OF"
  | "REGIONAL_OF"
  // Morphological relationships
  | "HAS_ROOT"
  | "DERIVED_FROM"
  | "INFLECTION_OF"
  | "COMPOUND_WITH"
  // Cross form relationships
  | "ADVERB_OF"
  | "NOUN_OF"
  | "VERB_OF"
  | "ADJECTIVE_OF"
  // Noun relationships
  | "ARTICLE_OF"
  | "PLURAL_OF"
  | "DIMINUTIVE_OF"
  // Degree relationships
  | "COMPARATIVE_OF"
  | "SUPERLATIVE_OF"
  // Verb conjugation relationships
  | "IMPERATIVE_OF"
  | "PRESENT_SINGULAR_FIRST_OF"
  | "PRESENT_SINGULAR_SECOND_OF"
  | "PRESENT_SINGULAR_THIRD_OF"
  | "PRESENT_PLURAL_OF"
  | "PAST_SINGULAR_OF"
  | "PAST_PLURAL_OF"
  | "PAST_PARTICIPLE_OF"
  | "PRESENT_PARTICIPLE_OF"
  | "PRESENT_SUBJUNCTIVE_OF"
  | "PAST_SUBJUNCTIVE_OF";

export interface Relationship {
  type: RelationshipTypes;
  target: string;
}

export interface Word {
  text: string;
  form?: Form[];
  irregular?: boolean;
}

export interface Verb extends Word {
  type?: VerbTypes[];
  separable?: boolean;
}

export interface Noun extends Word {
  type?: NounTypes[];
  article?: Article;
}

export interface Adjective extends Word {
  type?: AdjectiveTypes[];
}

export interface Adverb extends Word {
  type?: AdverbTypes[];
}

export interface Phrase {
  text: string;
}

export interface Sentence {
  text: string;
}

// API Request/Response types
export interface CreateWordRequest {
  text: string;
  form?: Form[];
  irregular?: boolean;
  relationships?: Relationship[];
}

export interface WordResponse {
  text: string;
  form?: Form[];
  type?: string[];
  irregular?: boolean;
  separable?: boolean;
  article?: Article;
}

export interface WordWithRelationshipsResponse extends WordResponse {
  relationships?: {
    type: string;
    target: WordResponse;
  }[];
}

export interface CreateVerbRequest {
  text: string;
  form?: Form[];
  irregular?: boolean;
  type?: VerbTypes[];
  separable?: boolean;
  relationships?: Relationship[];
}

export interface CreateNounRequest {
  text: string;
  form?: Form[];
  irregular?: boolean;
  type?: NounTypes[];
  article?: Article;
  relationships?: Relationship[];
}

export interface CreateAdjectiveRequest {
  text: string;
  form?: Form[];
  irregular?: boolean;
  type?: AdjectiveTypes[];
  relationships?: Relationship[];
}

export interface CreateAdverbRequest {
  text: string;
  form?: Form[];
  irregular?: boolean;
  type?: AdverbTypes[];
  relationships?: Relationship[];
}

export interface ExtractWordsFromSentenceRequest {
  sentence: string;
}

// API Response wrapper types
export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

export interface ApiError {
  error: string;
  message: string;
  statusCode: number;
  timestamp: string;
  path: string;
  details?: Record<string, unknown>;
}

// Word category types for UI
export type WordCategory =
  | "verbs"
  | "nouns"
  | "adjectives"
  | "adverbs"
  | "phrases"
  | "sentences"
  | "all";

export interface CategoryInfo {
  type: WordCategory;
  label: string;
  count: number;
  icon: string;
  description: string;
}
