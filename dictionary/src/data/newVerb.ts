// every string here represent a dutch word as written exactly
// If the same word exists in different fields just keep it in the first and leave the others empty
// in the whole object of this type there shouldn't be any identical strings including the roots
// The root field is optional, and it's only used when a verb has a root that is not listed in any other field and considered a valid word in itself
export interface NewVerb {
  infinitive?: string;
  verbForms?: {
    PRESENT_SINGULAR_FIRST?: string[];
    PRESENT_SINGULAR_SECOND?: string[];
    PRESENT_SINGULAR_THIRD?: string[];
    PAST_SINGULAR?: string[];
    PAST_PLURAL?: string[];
    PAST_PARTICIPLE?: string[];
    PRESENT_PARTICIPLE?: string[];
    PRESENT_SUBJUNCTIVE?: string[];
    PAST_SUBJUNCTIVE?: string[];
    IMPERATIVE?: string[];
  };
  metadata?: {
    irregular?: true;
    separable?: true;
  };
  ROOT?: string[]; // This represent the roots that doesn't exist as a form. so "bel" in not the root of "bellen"
}

export const verbs: NewVerb[] = [
  {
    infinitive: "zijn",
    verbForms: {
      PRESENT_SINGULAR_FIRST: ["ben"],
      PRESENT_SINGULAR_SECOND: ["bent"],
      PRESENT_SINGULAR_THIRD: ["is"],
      PAST_SINGULAR: ["was"],
      PAST_PLURAL: ["waren"],
      PAST_PARTICIPLE: ["geweest"],
      PRESENT_PARTICIPLE: ["zijnde"],
      PRESENT_SUBJUNCTIVE: ["zij"],
      PAST_SUBJUNCTIVE: ["ware"],
      IMPERATIVE: ["wees"],
    },
    metadata: { irregular: true },
  },
  {
    infinitive: "hebben",
    verbForms: {
      PRESENT_SINGULAR_FIRST: ["heb"],
      PRESENT_SINGULAR_SECOND: ["hebt"],
      PRESENT_SINGULAR_THIRD: ["heeft"],
      PAST_SINGULAR: ["had"],
      PAST_PLURAL: ["hadden"],
      PAST_PARTICIPLE: ["gehad"],
      PRESENT_PARTICIPLE: ["hebbende"],
      PRESENT_SUBJUNCTIVE: ["hebbe"],
      PAST_SUBJUNCTIVE: ["hadde"],
      IMPERATIVE: ["heb"],
    },
    metadata: { irregular: true },
  },
  {
    infinitive: "gaan",
    verbForms: {
      PRESENT_SINGULAR_FIRST: ["ga"],
      PRESENT_SINGULAR_SECOND: ["gaat"],
      PRESENT_SINGULAR_THIRD: ["gaat"],
      PAST_SINGULAR: ["ging"],
      PAST_PLURAL: ["gingen"],
      PAST_PARTICIPLE: ["gegaan"],
      PRESENT_PARTICIPLE: ["gaande"],
      PRESENT_SUBJUNCTIVE: ["ga"],
      PAST_SUBJUNCTIVE: ["ginge"],
      IMPERATIVE: [], // "ga" already listed above
    },
    metadata: { irregular: true },
  },
  {
    infinitive: "komen",
    verbForms: {
      PRESENT_SINGULAR_FIRST: ["kom"],
      PRESENT_SINGULAR_SECOND: ["komt"],
      PRESENT_SINGULAR_THIRD: ["komt"],
      PAST_SINGULAR: ["kwam"],
      PAST_PLURAL: ["kwamen"],
      PAST_PARTICIPLE: ["gekomen"],
      PRESENT_PARTICIPLE: ["komende"],
      PRESENT_SUBJUNCTIVE: ["kome"],
      PAST_SUBJUNCTIVE: ["kwame"],
      IMPERATIVE: [], // "kom" already used
    },
    metadata: { irregular: true },
  },
  {
    infinitive: "zien",
    verbForms: {
      PRESENT_SINGULAR_FIRST: ["zie"],
      PRESENT_SINGULAR_SECOND: ["ziet"],
      PRESENT_SINGULAR_THIRD: ["ziet"],
      PAST_SINGULAR: ["zag"],
      PAST_PLURAL: ["zagen"],
      PAST_PARTICIPLE: ["gezien"],
      PRESENT_PARTICIPLE: ["ziende"],
      PRESENT_SUBJUNCTIVE: ["zie"],
      PAST_SUBJUNCTIVE: ["zage"],
      IMPERATIVE: [], // "zie" already used
    },
    metadata: { irregular: true },
  },
];
