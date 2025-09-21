import { z } from 'zod';

// *--------------------------------------------------------------------
// * SCHEMAS
// *--------------------------------------------------------------------

// Word Forms
export const FormSchema = z.enum([
  'noun',
  'verb',
  'adjective',
  'adverb',
  'pronoun',
  'preposition',
  'conjunction',
  'interjection',
  'article',
  'numeral',
]);

// Verb types
export const VerbTypesSchema = z.enum([
  'imperative',
  'infinitive',
  'present singular first',
  'present singular second',
  'present singular third',
  'present plural',
  'past singular',
  'past plural',
  'past participle',
  'present participle',
  'present subjunctive',
  'past subjunctive',
]);

// Adjective types
export const AdjectiveTypesSchema = z.enum([
  'base',
  'comparative',
  'superlative',
  'base inflected',
  'comparative inflected',
  'superlative inflected',
]);

// Noun types
export const NounTypesSchema = z.enum([
  'singular',
  'plural',
  'diminutive',
  'genitive',
]);

// Adverb types
export const AdverbTypesSchema = z.enum(['base', 'comparative', 'superlative']);

// Article
export const ArticleSchema = z.enum(['de', 'het']);

// *--------------------------------------------------------------------
// * RELATIONSHIP SCHEMAS
// *--------------------------------------------------------------------

// Semantic relationships
export const SemanticRelationshipsSchema = z.enum([
  'SYNONYM_OF',
  'ANTONYM_OF',
  'RELATED_TO',
  'HYPONYM_OF', // hyponym -> hypernym (e.g. 'appel' HYPONYM_OF 'vrucht')
  'MERONYM_OF', // meronym -> holonym (e.g. 'blad' MERONYM_OF 'boom')
  'BELONGS_TO_FIELD', // word -> semantic field/domain
]);

// Phrase and sentence relationships
export const PhraseRelationshipsSchema = z.enum([
  'CONSIST_OF', // phrase -> word
]);

export const SentenceRelationshipsSchema = z.enum([
  'EXAMPLE_OF', // sentence -> word
]);

// Register relationships
export const RegisterRelationshipsSchema = z.enum([
  'INFORMAL_OF',
  'ARCHAIC_OF',
  'SLANG_OF',
  'REGIONAL_OF',
]);

// Morphological relationships
export const MorphologicalRelationshipsSchema = z.enum([
  'HAS_ROOT',
  'DERIVED_FROM',
  'INFLECTION_OF',
  'COMPOUND_WITH',
]);

// Cross form relationships
export const CrossFormRelationshipsSchema = z.enum([
  'ADVERB_OF',
  'NOUN_OF',
  'VERB_OF',
  'ADJECTIVE_OF',
]);

// Noun relationships
export const NounRelationshipsSchema = z.enum([
  'ARTICLE_OF',
  'PLURAL_OF',
  'DIMINUTIVE_OF',
]);

// Degree relationships
export const DegreeRelationshipsSchema = z.enum([
  'COMPARATIVE_OF',
  'SUPERLATIVE_OF',
]);

// Verb conjugation relationships
export const VerbConjugationRelationshipsSchema = z.enum([
  'IMPERATIVE_OF',
  'PRESENT_SINGULAR_FIRST_OF',
  'PRESENT_SINGULAR_SECOND_OF',
  'PRESENT_SINGULAR_THIRD_OF',
  'PRESENT_PLURAL_OF',
  'PAST_SINGULAR_OF',
  'PAST_PLURAL_OF',
  'PAST_PARTICIPLE_OF',
  'PRESENT_PARTICIPLE_OF',
  'PRESENT_SUBJUNCTIVE_OF',
  'PAST_SUBJUNCTIVE_OF',
]);

// Combined union schema for all relationship types
export const RelationshipTypesSchema = z.union([
  SemanticRelationshipsSchema,
  RegisterRelationshipsSchema,
  MorphologicalRelationshipsSchema,
  CrossFormRelationshipsSchema,
  NounRelationshipsSchema,
  DegreeRelationshipsSchema,
  VerbConjugationRelationshipsSchema,
  PhraseRelationshipsSchema,
  SentenceRelationshipsSchema,
]);

// *--------------------------------------------------------------------
// * TYPES
// *--------------------------------------------------------------------

export type Form = z.infer<typeof FormSchema>;
export type VerbTypes = z.infer<typeof VerbTypesSchema>;
export type AdjectiveTypes = z.infer<typeof AdjectiveTypesSchema>;
export type NounTypes = z.infer<typeof NounTypesSchema>;
export type AdverbTypes = z.infer<typeof AdverbTypesSchema>;
export type Article = z.infer<typeof ArticleSchema>;
export type SemanticRelationships = z.infer<typeof SemanticRelationshipsSchema>;
export type RegisterRelationships = z.infer<typeof RegisterRelationshipsSchema>;
export type MorphologicalRelationships = z.infer<
  typeof MorphologicalRelationshipsSchema
>;
export type CrossFormRelationships = z.infer<
  typeof CrossFormRelationshipsSchema
>;
export type NounRelationships = z.infer<typeof NounRelationshipsSchema>;
export type DegreeRelationships = z.infer<typeof DegreeRelationshipsSchema>;
export type VerbConjugationRelationships = z.infer<
  typeof VerbConjugationRelationshipsSchema
>;
export type PhraseRelationships = z.infer<typeof PhraseRelationshipsSchema>;
export type SentenceRelationships = z.infer<typeof SentenceRelationshipsSchema>;
export type RelationshipTypes = z.infer<typeof RelationshipTypesSchema>;

// *--------------------------------------------------------------------
// * UTILITIES
// *--------------------------------------------------------------------

// Helper object that combines all relationship enum values using Zod schemas
export const AllRelationshipTypes = {
  ...SemanticRelationshipsSchema.enum,
  ...RegisterRelationshipsSchema.enum,
  ...MorphologicalRelationshipsSchema.enum,
  ...CrossFormRelationshipsSchema.enum,
  ...NounRelationshipsSchema.enum,
  ...DegreeRelationshipsSchema.enum,
  ...VerbConjugationRelationshipsSchema.enum,
  ...PhraseRelationshipsSchema.enum,
  ...SentenceRelationshipsSchema.enum,
} as const;

// Utility to get all relationships of a specific category using Zod enum values
export const RelationshipCategories = {
  semantic: SemanticRelationshipsSchema.options,
  register: RegisterRelationshipsSchema.options,
  morphological: MorphologicalRelationshipsSchema.options,
  crossForm: CrossFormRelationshipsSchema.options,
  noun: NounRelationshipsSchema.options,
  degree: DegreeRelationshipsSchema.options,
  verbConjugation: VerbConjugationRelationshipsSchema.options,
  phrase: PhraseRelationshipsSchema.options,
  sentence: SentenceRelationshipsSchema.options,
} as const;

// Undirected/Symmetric relationships that should only exist once between any two nodes
export const UndirectedRelationships = new Set<RelationshipTypes>([
  'SYNONYM_OF',
  'ANTONYM_OF',
  'RELATED_TO',
] as const);

// Helper function to check if a relationship type is undirected/symmetric
export const isUndirectedRelationship = (
  relationshipType: RelationshipTypes,
): boolean => {
  return UndirectedRelationships.has(relationshipType);
};
