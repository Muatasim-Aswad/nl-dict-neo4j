import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
/**
 * DUTCH WORD DATA STRUCTURE RULES:
 *
 * 1. STRING CONTENT: Every string field contains exactly one Dutch word as it appears in the language
 *
 * 2. DUPLICATE PREVENTION: No Dutch word can appear more than once across ALL fields in this object
 *    - This includes: text field and all relationship targets
 *    - Each unique Dutch word must appear in exactly ONE location
 *
 * 3. RELATIONSHIPS: Relationships are used to connect words semantically
 *    - type: describes the relationship (e.g., "SYNONYM_OF", "ANTONYM_OF", "ROOT_OF")
 *    - target: the text of the target word
 */

// Base relationship schema
const RelationshipSchema = z.object({
  type: z.string().min(1, 'Relationship type is required'),
  target: z.string().min(1, 'Relationship target is required'),
});

// Base word schema
const CreateWordSchema = z.object({
  text: z.string().min(1, 'Word text is required'),
  form: z
    .array(
      z.enum([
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
      ]),
    )
    .optional(),
  irregular: z.literal(true).optional(),
  relationships: z.array(RelationshipSchema).optional(),
});

// Noun-specific schema
const CreateNounSchema = CreateWordSchema.extend({
  form: z
    .array(
      z.enum([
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
      ]),
    )
    .default(['noun']),
  type: z
    .array(z.enum(['singular', 'plural', 'diminutive', 'genitive']))
    .optional(),
  article: z.enum(['de', 'het']).optional(),
});

// Adjective-specific schema
const CreateAdjectiveSchema = CreateWordSchema.extend({
  form: z
    .array(
      z.enum([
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
      ]),
    )
    .default(['adjective']),
  type: z
    .array(
      z.enum([
        'base',
        'comparative',
        'superlative',
        'base inflected',
        'comparative inflected',
        'superlative inflected',
      ]),
    )
    .optional(),
});

// Adverb-specific schema
const CreateAdverbSchema = CreateWordSchema.extend({
  form: z
    .array(
      z.enum([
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
      ]),
    )
    .default(['adverb']),
  type: z.array(z.enum(['base', 'comparative', 'superlative'])).optional(),
});

// Query schemas for retrieving words with relationships
const GetWordWithRelationshipsSchema = z.object({
  text: z.string().min(1, 'Word text is required'),
  degree: z.enum(['1', '2']).default('1'),
});

// Export DTOs
export class CreateWordDto extends createZodDto(CreateWordSchema) {}
export class CreateNounDto extends createZodDto(CreateNounSchema) {}
export class CreateAdjectiveDto extends createZodDto(CreateAdjectiveSchema) {}
export class CreateAdverbDto extends createZodDto(CreateAdverbSchema) {}
export class GetWordWithRelationshipsDto extends createZodDto(
  GetWordWithRelationshipsSchema,
) {}

// Export types
export type CreateWordType = z.infer<typeof CreateWordSchema>;
export type CreateNounType = z.infer<typeof CreateNounSchema>;
export type CreateAdjectiveType = z.infer<typeof CreateAdjectiveSchema>;
export type CreateAdverbType = z.infer<typeof CreateAdverbSchema>;
export type GetWordWithRelationshipsType = z.infer<
  typeof GetWordWithRelationshipsSchema
>;

// Response DTOs
export interface WordResponse {
  text: string;
  form?: string[];
  type?: string[];
  irregular?: boolean;
  article?: 'de' | 'het';
  separable?: boolean;
  relationships?: Array<{
    type: string;
    target: string;
  }>;
}

export interface WordWithRelationshipsResponse extends WordResponse {
  relatedWords?: Array<WordResponse>;
}
