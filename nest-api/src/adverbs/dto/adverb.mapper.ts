import { Injectable } from '@nestjs/common';
import {
  Form,
  AdverbTypes,
  AdverbTypesSchema,
  DegreeRelationshipsSchema,
} from '../../common/enums';
import { Adverb, Word, Relationship } from '../../common/models';
import { CreateAdverbType } from './adverb.dto';

@Injectable()
export class AdverbMapper {
  mapCreateAdverbToEntities(adverbData: CreateAdverbType): (Adverb | Word)[] {
    const irregular = adverbData.metadata?.irregular || false;

    // Create base adverb
    const base: Adverb = {
      text: adverbData.base,
      form: ['adverb'],
      type: ['base'],
      ...(irregular && { irregular }),
    };

    // Create adverb forms
    const adverbForms: Adverb[] = [];
    if (adverbData.adverbForms) {
      for (const [key, value] of Object.entries(adverbData.adverbForms)) {
        const form: Form[] = ['adverb'];
        const type: AdverbTypes[] = [
          AdverbTypesSchema.parse(key.toLowerCase()),
        ];

        const _relationships: Relationship[] = [
          {
            type: DegreeRelationshipsSchema.parse(`${key}_OF`.toUpperCase()),
            target: base.text,
          },
        ];

        value?.forEach((text) => {
          adverbForms.push({
            text,
            form,
            type,
            _relationships,
            ...(irregular && { irregular }),
          });
        });
      }
    }

    // Create roots
    const roots: Word[] = [];
    adverbData.ROOT?.forEach((text) => {
      roots.push({
        text,
        _relationships: [
          {
            type: 'HAS_ROOT',
            target: base.text,
          },
        ],
      });
    });

    return [base, ...adverbForms, ...roots];
  }
}
