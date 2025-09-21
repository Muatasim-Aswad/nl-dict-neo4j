import { CreateVerbType } from '../verbs/dto/verb.dto';

export const sampleVerbs: CreateVerbType[] = [
  {
    infinitive: 'zijn',
    verbForms: {
      PRESENT_SINGULAR_FIRST: ['ben'],
      PRESENT_SINGULAR_SECOND: ['bent'],
      PRESENT_SINGULAR_THIRD: ['is'],
      PAST_SINGULAR: ['was'],
      PAST_PLURAL: ['waren'],
      PAST_PARTICIPLE: ['geweest'],
      PRESENT_PARTICIPLE: ['zijnde'],
      PRESENT_SUBJUNCTIVE: ['zij'],
      PAST_SUBJUNCTIVE: ['ware'],
      IMPERATIVE: ['wees'],
    },
    metadata: { irregular: true },
  },
  {
    infinitive: 'hebben',
    verbForms: {
      PRESENT_SINGULAR_FIRST: ['heb'],
      PRESENT_SINGULAR_SECOND: ['hebt'],
      PRESENT_SINGULAR_THIRD: ['heeft'],
      PAST_SINGULAR: ['had'],
      PAST_PLURAL: ['hadden'],
      PAST_PARTICIPLE: ['gehad'],
      PRESENT_PARTICIPLE: ['hebbende'],
      PRESENT_SUBJUNCTIVE: ['hebbe'],
      PAST_SUBJUNCTIVE: ['hadde'],
      IMPERATIVE: ['heb'],
    },
    metadata: { irregular: true },
  },
  {
    infinitive: 'gaan',
    verbForms: {
      PRESENT_SINGULAR_FIRST: ['ga'],
      PRESENT_SINGULAR_SECOND: ['gaat'],
      PRESENT_SINGULAR_THIRD: ['gaat'],
      PAST_SINGULAR: ['ging'],
      PAST_PLURAL: ['gingen'],
      PAST_PARTICIPLE: ['gegaan'],
      PRESENT_PARTICIPLE: ['gaande'],
      IMPERATIVE: ['ga'],
    },
    metadata: { irregular: true },
  },
];
