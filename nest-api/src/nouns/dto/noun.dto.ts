import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

/**
 * DUTCH NOUN DATA STRUCTURE RULES:
 *
 * 1. STRING CONTENT: Every string field contains exactly one Dutch word as it appears in the language
 *
 * 2. DUPLICATE PREVENTION: No Dutch word can appear more than once across ALL fields in this object
 *    - This includes: singular, all nounForms arrays, and ROOT array
 *    - Each unique Dutch word must appear in exactly ONE location
 *
 * 3. FIELD PRIORITY: When the same Dutch word could belong to multiple fields:
 *    - Keep the word in the FIRST applicable field (based on field order in schema)
 *    - Leave all other potential fields empty for that word
 *    - Field priority order: singular → nounForms (in schema order) → ROOT
 *
 * 4. ROOT FIELD USAGE: Only use ROOT field for noun roots that:
 *    - Are valid Dutch words by themselves
 *    - Do NOT already appear in singular or any nounForms field
 *
 * EXAMPLE - INCORRECT (has duplicates):
 * {
 *   singular: "huis",
 *   nounForms: { PLURAL: ["huizen"], DIMINUTIVE: ["huisje", "huis"] },
 *   ROOT: ["huis"]
 * }
 *
 * EXAMPLE - CORRECT (no duplicates):
 * {
 *   singular: "huis",
 *   nounForms: { PLURAL: ["huizen"], DIMINUTIVE: ["huisje"] },
 *   ROOT: []
 * }
 */
export const CreateNounSchema = z.object({
  singular: z.string().min(1, 'Singular form is required'),
  nounForms: z
    .object({
      plural: z.array(z.string()).optional(),
      diminutive: z.array(z.string()).optional(),
      genitive: z.array(z.string()).optional(),
    })
    .optional(),
  metadata: z
    .object({
      article: z.enum(['de', 'het']).optional(),
      irregular: z.literal(true).optional(),
    })
    .optional(),
  ROOT: z.array(z.string()).optional(),
});

export class CreateNounDto extends createZodDto(CreateNounSchema) {}

export type CreateNounType = z.infer<typeof CreateNounSchema>;
