import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

/**
 * DUTCH ADJECTIVE DATA STRUCTURE RULES:
 *
 * 1. STRING CONTENT: Every string field contains exactly one Dutch word as it appears in the language
 *
 * 2. DUPLICATE PREVENTION: No Dutch word can appear more than once across ALL fields in this object
 *    - This includes: base, all adjectiveForms arrays, and ROOT array
 *    - Each unique Dutch word must appear in exactly ONE location
 *
 * 3. FIELD PRIORITY: When the same Dutch word could belong to multiple fields:
 *    - Keep the word in the FIRST applicable field (based on field order in schema)
 *    - Leave all other potential fields empty for that word
 *    - Field priority order: base → adjectiveForms (in schema order) → ROOT
 *
 * 4. ROOT FIELD USAGE: Only use ROOT field for adjective roots that:
 *    - Are valid Dutch words by themselves
 *    - Do NOT already appear in base or any adjectiveForms field
 *
 * EXAMPLE - INCORRECT (has duplicates):
 * {
 *   base: "groot",
 *   adjectiveForms: { COMPARATIVE: ["groter"], SUPERLATIVE: ["grootst", "groot"] },
 *   ROOT: ["groot"]
 * }
 *
 * EXAMPLE - CORRECT (no duplicates):
 * {
 *   base: "groot",
 *   adjectiveForms: { COMPARATIVE: ["groter"], SUPERLATIVE: ["grootst"] },
 *   ROOT: []
 * }
 */
export const CreateAdjectiveSchema = z
  .object({
    base: z.string().min(1, 'Base form is required'),
    adjectiveForms: z
      .object({
        comparative: z.array(z.string()).optional(),
        superlative: z.array(z.string()).optional(),
        base_inflected: z.array(z.string()).optional(),
        comparative_inflected: z.array(z.string()).optional(),
        superlative_inflected: z.array(z.string()).optional(),
      })
      .optional(),
    metadata: z
      .object({
        irregular: z.literal(true).optional(),
      })
      .optional(),
    ROOT: z.array(z.string()).optional(),
  })
  .refine(
    (data) => {
      // If adjectiveForms doesn't exist, no validation needed
      if (!data.adjectiveForms) return true;

      const forms = data.adjectiveForms;

      // If comparative_inflected exists, comparative must exist
      if (
        forms.comparative_inflected &&
        forms.comparative_inflected.length > 0
      ) {
        if (!forms.comparative || forms.comparative.length === 0) {
          return false;
        }
      }

      // If superlative_inflected exists, superlative must exist
      if (
        forms.superlative_inflected &&
        forms.superlative_inflected.length > 0
      ) {
        if (!forms.superlative || forms.superlative.length === 0) {
          return false;
        }
      }

      return true;
    },
    {
      message:
        'If inflected forms exist, their base forms must also exist (comparative_inflected requires comparative, superlative_inflected requires superlative)',
      path: ['adjectiveForms'],
    },
  );

export class CreateAdjectiveDto extends createZodDto(CreateAdjectiveSchema) {}

export type CreateAdjectiveType = z.infer<typeof CreateAdjectiveSchema>;
