import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

/**
 * DUTCH ADVERB DATA STRUCTURE RULES:
 *
 * 1. STRING CONTENT: Every string field contains exactly one Dutch word as it appears in the language
 *
 * 2. DUPLICATE PREVENTION: No Dutch word can appear more than once across ALL fields in this object
 *    - This includes: base, all adverbForms arrays, and ROOT array
 *    - Each unique Dutch word must appear in exactly ONE location
 *
 * 3. FIELD PRIORITY: When the same Dutch word could belong to multiple fields:
 *    - Keep the word in the FIRST applicable field (based on field order in schema)
 *    - Leave all other potential fields empty for that word
 *    - Field priority order: base → adverbForms (in schema order) → ROOT
 *
 * 4. ROOT FIELD USAGE: Only use ROOT field for adverb roots that:
 *    - Are valid Dutch words by themselves
 *    - Do NOT already appear in base or any adverbForms field
 *
 * EXAMPLE - INCORRECT (has duplicates):
 * {
 *   base: "snel",
 *   adverbForms: { COMPARATIVE: ["sneller"], SUPERLATIVE: ["snelst", "snel"] },
 *   ROOT: ["snel"]
 * }
 *
 * EXAMPLE - CORRECT (no duplicates):
 * {
 *   base: "snel",
 *   adverbForms: { COMPARATIVE: ["sneller"], SUPERLATIVE: ["snelst"] },
 *   ROOT: []
 * }
 */
export const CreateAdverbSchema = z.object({
  base: z.string().min(1, 'Base form is required'),
  adverbForms: z
    .object({
      comparative: z.array(z.string()).optional(),
      superlative: z.array(z.string()).optional(),
    })
    .optional(),
  metadata: z
    .object({
      irregular: z.literal(true).optional(),
    })
    .optional(),
  ROOT: z.array(z.string()).optional(),
});

export class CreateAdverbDto extends createZodDto(CreateAdverbSchema) {}

export type CreateAdverbType = z.infer<typeof CreateAdverbSchema>;
