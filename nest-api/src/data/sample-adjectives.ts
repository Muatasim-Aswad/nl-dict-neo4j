import { CreateAdjectiveType } from '../adjectives/dto/adjective.dto';

export const sampleAdjectives: CreateAdjectiveType[] = [
  {
    base: 'groot',
    adjectiveForms: {
      comparative: ['groter'],
      superlative: ['grootst'],
      base_inflected: ['grote'],
      comparative_inflected: ['grotere'],
      superlative_inflected: ['grootste'],
    },
  },
  {
    base: 'klein',
    adjectiveForms: {
      comparative: ['kleiner'],
      superlative: ['kleinst'],
      base_inflected: ['kleine'],
      comparative_inflected: ['kleinere'],
      superlative_inflected: ['kleinste'],
    },
  },
  {
    base: 'goed',
    adjectiveForms: {
      comparative: ['beter'],
      superlative: ['best'],
      base_inflected: ['goede'],
      comparative_inflected: ['betere'],
      superlative_inflected: ['beste'],
    },
    metadata: { irregular: true },
  },
  {
    base: 'mooi',
    adjectiveForms: {
      comparative: ['mooier'],
      superlative: ['mooist'],
      base_inflected: ['mooie'],
      comparative_inflected: ['mooiere'],
      superlative_inflected: ['mooiste'],
    },
  },
  {
    base: 'lang',
    adjectiveForms: {
      comparative: ['langer'],
      superlative: ['langst'],
      base_inflected: ['lange'],
      comparative_inflected: ['langere'],
      superlative_inflected: ['langste'],
    },
  },
  {
    base: 'kort',
    adjectiveForms: {
      comparative: ['korter'],
      superlative: ['kortst'],
      base_inflected: ['korte'],
      comparative_inflected: ['kortere'],
      superlative_inflected: ['kortste'],
    },
  },
  {
    base: 'hoog',
    adjectiveForms: {
      comparative: ['hoger'],
      superlative: ['hoogst'],
      base_inflected: ['hoge'],
      comparative_inflected: ['hogere'],
      superlative_inflected: ['hoogste'],
    },
  },
  {
    base: 'laag',
    adjectiveForms: {
      comparative: ['lager'],
      superlative: ['laagst'],
      base_inflected: ['lage'],
      comparative_inflected: ['lagere'],
      superlative_inflected: ['laagste'],
    },
  },
];
