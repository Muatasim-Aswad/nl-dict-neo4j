import { CreateNounType } from '../nouns/dto/noun.dto';

export const sampleNouns: CreateNounType[] = [
  {
    singular: 'huis',
    nounForms: {
      plural: ['huizen'],
      diminutive: ['huisje'],
    },
    metadata: { article: 'het' },
  },
  {
    singular: 'auto',
    nounForms: {
      plural: ["auto's"],
      diminutive: ['autootje'],
    },
    metadata: { article: 'de' },
  },
  {
    singular: 'kind',
    nounForms: {
      plural: ['kinderen'],
      diminutive: ['kindje'],
    },
    metadata: { article: 'het', irregular: true },
  },
  {
    singular: 'boek',
    nounForms: {
      plural: ['boeken'],
      diminutive: ['boekje'],
    },
    metadata: { article: 'het' },
  },
  {
    singular: 'vrouw',
    nounForms: {
      plural: ['vrouwen'],
      diminutive: ['vrouwtje'],
    },
    metadata: { article: 'de' },
  },
  {
    singular: 'man',
    nounForms: {
      plural: ['mannen'],
      diminutive: ['mannetje'],
    },
    metadata: { article: 'de' },
  },
  {
    singular: 'tafel',
    nounForms: {
      plural: ['tafels'],
      diminutive: ['tafeltje'],
    },
    metadata: { article: 'de' },
  },
  {
    singular: 'water',
    nounForms: {
      diminutive: ['watertje'],
    },
    metadata: { article: 'het' },
  },
];
