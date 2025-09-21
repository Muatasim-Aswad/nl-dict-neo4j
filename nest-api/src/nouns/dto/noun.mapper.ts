import { Injectable } from '@nestjs/common';
import {
  Form,
  NounTypes,
  NounTypesSchema,
  NounRelationshipsSchema,
} from '../../common/enums';
import { Noun, Word, Relationship } from '../../common/models';
import { CreateNounType } from './noun.dto';

@Injectable()
export class NounMapper {
  mapCreateNounToEntities(nounData: CreateNounType): (Noun | Word)[] {
    const irregular = nounData.metadata?.irregular || false;
    const article = nounData.metadata?.article;

    // Create singular noun
    const singular: Noun = {
      text: nounData.singular,
      form: ['noun'],
      type: ['singular'],
      ...(irregular && { irregular }),
      ...(article && { article }),
    };

    // Create noun forms
    const nounForms: Noun[] = [];
    if (nounData.nounForms) {
      for (const [key, value] of Object.entries(nounData.nounForms)) {
        const form: Form[] = ['noun'];
        const type: NounTypes[] = [NounTypesSchema.parse(key.toLowerCase())];
        const _relationships: Relationship[] = [
          {
            type: NounRelationshipsSchema.parse(`${key}_OF`.toUpperCase()),
            target: singular.text,
          },
        ];

        // Determine the correct article based on noun type
        const getArticleForType = (nounType: string) => {
          switch (nounType.toLowerCase()) {
            case 'diminutive':
              return 'het'; // Diminutives always use 'het'
            case 'plural':
              return 'de'; // Plurals always use 'de'
            case 'genitive':
              return undefined; // Genitives have no article
            default:
              return undefined;
          }
        };

        const nounTypeArticle = getArticleForType(key);

        value?.forEach((text) => {
          nounForms.push({
            text,
            form,
            type,
            _relationships,
            ...(irregular && { irregular }),
            ...(nounTypeArticle && { article: nounTypeArticle }),
          });
        });
      }
    }

    // Create roots
    const roots: Word[] = [];
    nounData.ROOT?.forEach((text) => {
      roots.push({
        text,
        _relationships: [
          {
            type: 'HAS_ROOT',
            target: singular.text,
          },
        ],
      });
    });

    return [singular, ...nounForms, ...roots];
  }
}
