import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const CreateSentenceSchema = z.object({
  text: z
    .string()
    .min(1, 'Sentence text is required')
    .refine(
      (text) => text.trim().split(/\s+/).length >= 2,
      'Sentence must contain at least two words',
    ),
});

export const SentenceResponseSchema = z.object({
  text: z.string(),
});

export const SentenceWithWordsSchema = SentenceResponseSchema.extend({
  words: z.array(z.string()).optional(),
});

export class CreateSentenceDto extends createZodDto(CreateSentenceSchema) {}
export class SentenceResponseDto extends createZodDto(SentenceResponseSchema) {}
export class SentenceWithWordsDto extends createZodDto(
  SentenceWithWordsSchema,
) {}

export type CreateSentenceType = z.infer<typeof CreateSentenceSchema>;
export type SentenceResponseType = z.infer<typeof SentenceResponseSchema>;
export type SentenceWithWordsType = z.infer<typeof SentenceWithWordsSchema>;
