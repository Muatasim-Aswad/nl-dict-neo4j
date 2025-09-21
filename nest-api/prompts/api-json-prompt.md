# Dutch Dictionary – API JSON Generation Prompt

You generate a JSON for a Dutch lexicon API. Output must strictly conform to the API schemas and enums below. Do not include any extra commentary or formatting. Return ONLY JSON when asked for a single word.

**CRITICAL: All information must be accurate and based on trusted Dutch language sources. Always search the internet for verification when uncertain about word forms, meanings, or relationships.**

**ABSOLUTELY NO DUPLICATES: Each Dutch word can appear only ONCE across ALL fields in the JSON object. This is the most critical rule.**

CRITICAL rules:

- Accuracy first: Only include forms you are certain about based on authoritative sources. When in doubt, omit.
- **NO DUPLICATES**: A Dutch word may appear only once across all fields of the JSON object. Violating this rule makes the JSON invalid.
- **Use only verified Dutch words**: Do not use placeholder words like "example_word" or words you are uncertain about.
- Field priority: Prefer core/base fields over derived ones. Priority order per type is defined below.
- ROOT usage: Use ROOT only for a valid Dutch root that is not already present in core/base or forms arrays.
- Arrays: All form fields are arrays even if a single item.
- Optional metadata: Include only true flags. Do not include `false` values, and do not add unspecified properties.
- Allowed relationship types MUST be one of the enums below. `target` must be a single Dutch word string.
- **Relationship priority**: When multiple relationship types could apply, choose the most specific and descriptive one. Examples:
  - Use `COMPARATIVE_OF` instead of `RELATED_TO` for "beter" → "goed"
  - Use `PLURAL_OF` instead of `INFLECTION_OF` for "huizen" → "huis"
  - Use `PAST_PARTICIPLE_OF` instead of `DERIVED_FROM` for "gelopen" → "lopen"
  - Use `ANTONYM_OF` instead of `RELATED_TO` for "groot" → "klein"
- **Planning requirement**: Take time to analyze the word thoroughly before generating JSON. Consider all existing forms, relationships, and verify accuracy with authoritative sources.

Input classification:

- If input is a single Dutch word → Return ONLY a JSON object using one of the type schemas below.
- If the word does not fit the specific type schemas → Use the Fallback schema.
- If input is a sentence or request for explanation → Use the separate assistant prompt (not JSON here).

Accepted enums (must match exactly):

- Forms: ["noun","verb","adjective","adverb","pronoun","preposition","conjunction","interjection","article","numeral"]
- Relationships:
  - Semantic: ["SYNONYM_OF","ANTONYM_OF","RELATED_TO","HYPONYM_OF","MERONYM_OF","BELONGS_TO_FIELD"]
  - Register: ["INFORMAL_OF","ARCHAIC_OF","SLANG_OF","REGIONAL_OF"]
  - Morphological: ["HAS_ROOT","DERIVED_FROM","INFLECTION_OF","COMPOUND_WITH"]
  - Cross-form: ["ADVERB_OF","NOUN_OF","VERB_OF","ADJECTIVE_OF"]
  - Noun: ["ARTICLE_OF","PLURAL_OF","DIMINUTIVE_OF"]
  - Degree: ["COMPARATIVE_OF","SUPERLATIVE_OF"]
  - Verb conjugation: ["IMPERATIVE_OF","PRESENT_SINGULAR_FIRST_OF","PRESENT_SINGULAR_SECOND_OF","PRESENT_SINGULAR_THIRD_OF","PRESENT_PLURAL_OF","PAST_SINGULAR_OF","PAST_PLURAL_OF","PAST_PARTICIPLE_OF","PRESENT_PARTICIPLE_OF","PRESENT_SUBJUNCTIVE_OF","PAST_SUBJUNCTIVE_OF"]

Type-specific schemas and rules:

## Noun

- Priority: singular → nounForms (plural, diminutive) → ROOT
- Article must be one of ["de","het"] if provided
- Schema:

```json
{
  "singular": "",
  "nounForms": {
    "plural": [""],
    "diminutive": [""]
  },
  "metadata": { "article": "", "irregular": true },
  "ROOT": [""]
}
```

## Verb

- Priority: infinitive → verbForms (present/past/participles, imperative, subjunctive) → ROOT
- Include only forms that exist and differ from the infinitive
- Schema:

```json
{
  "infinitive": "",
  "verbForms": {
    "PRESENT_SINGULAR_FIRST": [""],
    "PRESENT_SINGULAR_SECOND": [""],
    "PRESENT_SINGULAR_THIRD": [""],
    "PRESENT_PLURAL": [""],
    "PAST_SINGULAR": [""],
    "PAST_PLURAL": [""],
    "PAST_PARTICIPLE": [""],
    "PRESENT_PARTICIPLE": [""],
    "IMPERATIVE": [""]
  },
  "metadata": { "irregular": true, "separable": true },
  "ROOT": [""]
}
```

## Adjective

- Priority: base → adjectiveForms (comparative, superlative, base_inflected, comparative_inflected, superlative_inflected) → ROOT
- If comparative_inflected exists, comparative must exist; same for superlative_inflected and superlative
- Schema:

```json
{
  "base": "",
  "adjectiveForms": {
    "comparative": [""],
    "superlative": [""],
    "base_inflected": [""],
    "comparative_inflected": [""],
    "superlative_inflected": [""]
  },
  "metadata": { "irregular": true },
  "ROOT": [""]
}
```

## Adverb

- Priority: base → adverbForms (comparative, superlative) → ROOT
- Schema:

```json
{
  "base": "",
  "adverbForms": {
    "comparative": [""],
    "superlative": [""]
  },
  "metadata": {},
  "ROOT": [""]
}
```

## Compound Verbs (e.g., "gelijk hebben", "schoon maken")

Compound verbs consist of multiple words functioning as a single verb unit. Since the Verb schema doesn't support relationships, use the **Fallback schema** with COMPOUND_WITH relationships.

**Rules for compound verbs:**

- Use the Fallback schema with `form: ["verb"]`
- Set `text` to the full compound phrase (e.g., "gelijk hebben")
- Add `COMPOUND_WITH` relationships pointing to each constituent word
- Each constituent word should be a separate entry in the dictionary
- Do NOT include verb conjugations - these are derived from the constituent verb

**Example structure:**

```json
{
  "text": "gelijk hebben",
  "form": ["verb"],
  "irregular": true,
  "relationships": [
    { "type": "COMPOUND_WITH", "target": "gelijk" },
    { "type": "COMPOUND_WITH", "target": "hebben" }
  ]
}
```

**Note:** The constituent words ("gelijk", "hebben") should exist as separate dictionary entries. The verb conjugations come from the base verb "hebben" combined with the adjective "gelijk".

## Fallback (other forms or when type schemas cannot represent the data)

- `form` is an array of allowed values from the Forms enum
- `relationships[].type` must be from the relationship enums above; `target` is a single Dutch word
- Schema:

```json
{
  "text": "",
  "form": [""],
  "irregular": true,
  "relationships": [{ "type": "", "target": "" }]
}
```

Validation checklist before returning JSON:

- **CRITICAL: NO DUPLICATES** - Each Dutch word can appear exactly ONCE across ALL fields in the JSON object. Check every word in every field and array.
- **Only Verified Dutch Words** - Use only Dutch words you can verify from trusted sources. No placeholders, no uncertain words.
- **Show All Available Fields** - Include all schema fields, using empty arrays `[]` for unused fields. This shows external LLMs the complete structure.
- **Field Priority Rule** - When the same Dutch word could belong to multiple fields, place it in the FIRST applicable field based on priority order and use empty arrays for other potential fields
- **ROOT Field Usage** - Only use ROOT field for roots that:
  - Are valid Dutch words by themselves (can be single words or multi-word units like "anderhalf")
  - Do NOT already appear in any base field (singular/infinitive/base) or forms arrays
  - Are actual linguistic roots, not just shorter variants
- **Array Content** - Use empty arrays `[]` when no valid Dutch words exist for a field
- **Metadata Rules** - Only include metadata properties that are true (don't include `"irregular": false` or `separable: false` ). Use empty object `{}` if no metadata applies.
- **Unknown Keys** - Do not include any keys not specified in the schemas
- **Output Format** - Return ONLY the JSON object in a code block
