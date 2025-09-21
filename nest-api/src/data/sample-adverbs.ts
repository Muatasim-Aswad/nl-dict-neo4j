import { CreateAdverbType } from '../adverbs/dto/adverb.dto';

export const sampleAdverbs: CreateAdverbType[] = [
  {
    base: 'snel',
    adverbForms: {
      comparative: ['sneller'],
      superlative: ['snelst'],
    },
  },
  {
    base: 'langzaam',
    adverbForms: {
      comparative: ['langzamer'],
      superlative: ['langzaamst'],
    },
  },
  {
    base: 'goed',
    adverbForms: {
      comparative: ['beter'],
      superlative: ['best'],
    },
    metadata: { irregular: true },
  },
  {
    base: 'slecht',
    adverbForms: {
      comparative: ['slechter'],
      superlative: ['slechtst'],
    },
  },
  {
    base: 'veel',
    adverbForms: {
      comparative: ['meer'],
      superlative: ['meest'],
    },
    metadata: { irregular: true },
  },
  {
    base: 'weinig',
    adverbForms: {
      comparative: ['minder'],
      superlative: ['minst'],
    },
    metadata: { irregular: true },
  },
  {
    base: 'hard',
    adverbForms: {
      comparative: ['harder'],
      superlative: ['hardst'],
    },
  },
  {
    base: 'zacht',
    adverbForms: {
      comparative: ['zachter'],
      superlative: ['zachtst'],
    },
  },
];
