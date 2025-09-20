export enum Form {
  Noun = 'noun',
  Verb = 'verb',
  Adjective = 'adjective',
  Adverb = 'adverb',
  Pronoun = 'pronoun',
  Preposition = 'preposition',
  Conjunction = 'conjunction',
  Interjection = 'interjection',
  Article = 'article',
  Numeral = 'numeral',
}

export enum VerbTypes {
  Imperative = 'imperative',
  Infinitive = 'infinitive',
  PresentSingularFirst = 'present singular first',
  PresentSingularSecond = 'present singular second',
  PresentSingularThird = 'present singular third',
  PresentPlural = 'present plural',
  PastSingular = 'past singular',
  PastPlural = 'past plural',
  PastParticiple = 'past participle',
  PresentParticiple = 'present participle',
  PresentSubjunctive = 'present subjunctive',
  PastSubjunctive = 'past subjunctive',
}

export enum AdjectiveTypes {
  Base = 'base',
  Comparative = 'comparative',
  Superlative = 'superlative',
  BaseInflected = 'base inflected',
  ComparativeInflected = 'comparative inflected',
  SuperlativeInflected = 'superlative inflected',
}

export enum NounTypes {
  Singular = 'singular',
  Plural = 'plural',
  Diminutive = 'diminutive',
  Genitive = 'genitive',
}

export enum AdverbTypes {
  Base = 'base',
  Comparative = 'comparative',
  Superlative = 'superlative',
}

export function isVerbType(value: string): value is VerbTypes {
  return Object.values(VerbTypes).includes(value as VerbTypes);
}

export function isNounType(value: string): value is NounTypes {
  return Object.values(NounTypes).includes(value as NounTypes);
}

export function isAdjectiveType(value: string): value is AdjectiveTypes {
  return Object.values(AdjectiveTypes).includes(value as AdjectiveTypes);
}

export function isAdverbType(value: string): value is AdverbTypes {
  return Object.values(AdverbTypes).includes(value as AdverbTypes);
}

export function isForm(value: string): value is Form {
  return Object.values(Form).includes(value as Form);
}
