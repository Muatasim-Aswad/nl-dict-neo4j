import {
  Form,
  VerbTypes,
  NounTypes,
  AdjectiveTypes,
  AdverbTypes,
} from './enums';

// App level type
export interface Relationship {
  type: string;
  target: string;
}

// App and DB level types, except where prefixed with _ then it's only app level
export interface Word {
  text: string;
  form?: Form[];
  irregular?: true;
  _relationships?: Relationship[];
}

export interface Verb extends Word {
  type?: VerbTypes[];
  separable?: true;
}

export interface Noun extends Word {
  type?: NounTypes[];
  article?: 'de' | 'het';
}

export interface Adjective extends Word {
  type?: AdjectiveTypes[];
}

export interface Adverb extends Word {
  type?: AdverbTypes[];
}
