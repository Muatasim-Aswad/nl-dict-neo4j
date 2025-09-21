import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const CreatePhraseSchema = z.object({
  text: z
    .string()
    .min(1, 'Phrase text is required')
    .refine(
      (text) => text.trim().split(/\s+/).length >= 2,
      'Phrase must contain at least two words',
    ),
});

export const PhraseResponseSchema = z.object({
  text: z.string(),
});

export const PhraseWithWordsSchema = PhraseResponseSchema.extend({
  words: z.array(z.string()).optional(),
});

export class CreatePhraseDto extends createZodDto(CreatePhraseSchema) {}
export class PhraseResponseDto extends createZodDto(PhraseResponseSchema) {}
export class PhraseWithWordsDto extends createZodDto(PhraseWithWordsSchema) {}

export type CreatePhraseType = z.infer<typeof CreatePhraseSchema>;
export type PhraseResponseType = z.infer<typeof PhraseResponseSchema>;
export type PhraseWithWordsType = z.infer<typeof PhraseWithWordsSchema>;
