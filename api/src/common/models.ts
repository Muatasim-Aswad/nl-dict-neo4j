import { z } from 'zod';
import {
  FormSchema,
  VerbTypesSchema,
  NounTypesSchema,
  AdjectiveTypesSchema,
  AdverbTypesSchema,
  RelationshipTypesSchema,
  ArticleSchema,
} from './enums';

// *--------------------------------------------------------------------
// * SCHEMAS
// *--------------------------------------------------------------------

// Relationship schema
export const RelationshipSchema = z.object({
  type: RelationshipTypesSchema,
  target: z.string().min(1, 'Relationship target is required'),
});

// Base Word
export const WordSchema = z.object({
  text: z.string().min(1, 'Word text is required'),
  form: z.array(FormSchema).optional(),
  irregular: z.literal(true).optional(),
  _relationships: z.array(RelationshipSchema).optional(),
});

// Verb
export const VerbSchema = WordSchema.extend({
  type: z.array(VerbTypesSchema).optional(),
  separable: z.literal(true).optional(),
});

// Noun
export const NounSchema = WordSchema.extend({
  type: z.array(NounTypesSchema).optional(),
  article: ArticleSchema.optional(),
});

// Adjective
export const AdjectiveSchema = WordSchema.extend({
  type: z.array(AdjectiveTypesSchema).optional(),
});

// Adverb
export const AdverbSchema = WordSchema.extend({
  type: z.array(AdverbTypesSchema).optional(),
});

// *--------------------------------------------------------------------
// * TYPES
// *--------------------------------------------------------------------
export type Relationship = z.infer<typeof RelationshipSchema>;
export type Word = z.infer<typeof WordSchema>;
export type Verb = z.infer<typeof VerbSchema>;
export type Noun = z.infer<typeof NounSchema>;
export type Adjective = z.infer<typeof AdjectiveSchema>;
export type Adverb = z.infer<typeof AdverbSchema>;
