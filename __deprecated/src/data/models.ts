export interface Relationship {
  type: string; // e.g. "HAS_ROOT". can be inferred from the object keys
  target: string; // the text of the target word node
}

// The only node type is Word, other types exist in the app layer and represented as properties of the Word node
export interface Word {
  text: string;
  form?: Form[];
  irregular?: true;
  _relationships?: Relationship[]; // this is the only field that is represented outside of the node props through the relationships
}

export interface Verb extends Word {
  type?: VerbTypes[];
  separable?: true;
}

export interface Noun extends Word {
  type?: NounTypes[];
  article?: "de" | "het";
}
export interface Adjective extends Word {
  type?: AdjectiveTypes[];
}

export interface Adverb extends Word {
  type?: AdverbTypes[];
}

export enum Form {
  Noun = "noun",
  Verb = "verb",
  Adjective = "adjective",
  Adverb = "adverb",
  Pronoun = "pronoun",
  Preposition = "preposition",
  Conjunction = "conjunction",
  Interjection = "interjection",
  Article = "article",
}

export enum VerbTypes {
  Imperative = "imperative",
  Infinitive = "infinitive",
  PresentSingularFirst = "present singular first",
  PresentSingularSecond = "present singular second",
  PresentSingularThird = "present singular third",
  PresentPlural = "present plural",
  PastSingular = "past singular",
  PastPlural = "past plural",
  PastParticiple = "past participle",
  PresentParticiple = "present participle",
  PresentSubjunctive = "present subjunctive",
  PastSubjunctive = "past subjunctive",
}

export function isVerbType(value: string): value is VerbTypes {
  return Object.values(VerbTypes).includes(value as VerbTypes);
}

export enum AdjectiveTypes {
  Base = "base", // mooi
  Comparative = "comparative", // mooier
  Superlative = "superlative", // mooist
  BaseInflected = "base inflected", // mooie
  ComparativeInflected = "comparative inflected", // mooiere
  SuperlativeInflected = "superlative inflected", // mooiste
}

export enum NounTypes {
  Singular = "singular",
  Plural = "plural",
  Diminutive = "diminutive",
  Genitive = "genitive", // archaic/literary/fixed phrases
}

export enum AdverbTypes {
  Base = "base",
  Comparative = "comparative",
  Superlative = "superlative",
}
