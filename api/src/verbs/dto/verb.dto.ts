import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

/**
 * DUTCH VERB DATA STRUCTURE RULES:
 *
 * 1. STRING CONTENT: Every string field contains exactly one Dutch word as it appears in the language
 *
 * 2. DUPLICATE PREVENTION: No Dutch word can appear more than once across ALL fields in this object
 *    - This includes: infinitive, all verbForms arrays, and ROOT array
 *    - Each unique Dutch word must appear in exactly ONE location
 *
 * 3. FIELD PRIORITY: When the same Dutch word could belong to multiple fields:
 *    - Keep the word in the FIRST applicable field (based on field order in schema)
 *    - Leave all other potential fields empty for that word
 *    - Field priority order: infinitive → verbForms (in schema order) → ROOT
 *
 * 4. ROOT FIELD USAGE: Only use ROOT field for verb roots that:
 *    - Are valid Dutch words by themselves
 *    - Do NOT already appear in infinitive or any verbForms field
 *
 * EXAMPLE - INCORRECT (has duplicates):
 * {
 *   infinitive: "lopen",
 *   verbForms: { PRESENT_SINGULAR_FIRST: ["loop"], PAST_SINGULAR: ["liep", "loop"] },
 *   ROOT: ["loop"]
 * }
 *
 * EXAMPLE - CORRECT (no duplicates):
 * {
 *   infinitive: "lopen",
 *   verbForms: { PRESENT_SINGULAR_FIRST: ["loop"], PAST_SINGULAR: ["liep"] },
 *   ROOT: []
 * }
 */
export const CreateVerbSchema = z.object({
  infinitive: z.string().min(1, 'Infinitive is required'),
  verbForms: z
    .object({
      PRESENT_SINGULAR_FIRST: z.array(z.string()).optional(),
      PRESENT_SINGULAR_SECOND: z.array(z.string()).optional(),
      PRESENT_SINGULAR_THIRD: z.array(z.string()).optional(),
      PRESENT_PLURAL: z.array(z.string()).optional(),
      PAST_SINGULAR: z.array(z.string()).optional(),
      PAST_PLURAL: z.array(z.string()).optional(),
      PAST_PARTICIPLE: z.array(z.string()).optional(),
      PRESENT_PARTICIPLE: z.array(z.string()).optional(),
      PRESENT_SUBJUNCTIVE: z.array(z.string()).optional(),
      PAST_SUBJUNCTIVE: z.array(z.string()).optional(),
      IMPERATIVE: z.array(z.string()).optional(),
    })
    .optional(),
  metadata: z
    .object({
      irregular: z.literal(true).optional(),
      separable: z.literal(true).optional(),
    })
    .optional(),
  ROOT: z.array(z.string()).optional(),
});

export class CreateVerbDto extends createZodDto(CreateVerbSchema) {}

export type CreateVerbType = z.infer<typeof CreateVerbSchema>;
