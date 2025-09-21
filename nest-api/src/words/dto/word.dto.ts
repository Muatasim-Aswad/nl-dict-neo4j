import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { FormSchema, RelationshipTypesSchema } from '../../common/enums';

export const CreateWordSchema = z.object({
  text: z.string().min(1, 'Word text is required'),
  form: z.array(FormSchema).optional(),
  irregular: z.literal(true).optional(),
  relationships: z
    .array(
      z.object({
        type: RelationshipTypesSchema,
        target: z.string().min(1, 'Relationship target is required'),
      }),
    )
    .optional(),
});

export const WordResponseSchema = z.object({
  text: z.string(),
  form: z.array(FormSchema).optional(),
  type: z.array(z.string()).optional(),
  irregular: z.boolean().optional(),
  separable: z.boolean().optional(),
  article: z.enum(['de', 'het']).optional(),
});

export const WordWithRelationshipsSchema = WordResponseSchema.extend({
  relationships: z
    .array(
      z.object({
        type: z.string(),
        target: WordResponseSchema,
      }),
    )
    .optional(),
});

export const ExtractWordsFromSentenceSchema = z.object({
  sentence: z
    .string()
    .min(1, 'Sentence is required')
    .refine(
      (text) => text.trim().split(/\s+/).length >= 2,
      'Sentence must contain at least two words',
    ),
});

export class CreateWordDto extends createZodDto(CreateWordSchema) {}
export class WordResponseDto extends createZodDto(WordResponseSchema) {}
export class WordWithRelationshipsDto extends createZodDto(
  WordWithRelationshipsSchema,
) {}
export class ExtractWordsFromSentenceDto extends createZodDto(
  ExtractWordsFromSentenceSchema,
) {}

export type CreateWordType = z.infer<typeof CreateWordSchema>;
export type WordResponseType = z.infer<typeof WordResponseSchema>;
export type WordWithRelationshipsType = z.infer<
  typeof WordWithRelationshipsSchema
>;
export type ExtractWordsFromSentenceType = z.infer<
  typeof ExtractWordsFromSentenceSchema
>;
