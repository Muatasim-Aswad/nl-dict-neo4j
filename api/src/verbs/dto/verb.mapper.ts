import { Injectable } from '@nestjs/common';
import {
  Form,
  VerbTypes,
  VerbTypesSchema,
  VerbConjugationRelationshipsSchema,
} from '../../common/enums';
import { Verb, Word, Relationship } from '../../common/models';
import { CreateVerbType } from '../dto/verb.dto';

@Injectable()
export class VerbMapper {
  mapCreateVerbToEntities(verbData: CreateVerbType): (Verb | Word)[] {
    const irregular = verbData.metadata?.irregular || false;
    const separable = verbData.metadata?.separable || false;

    // Create infinitive
    const infinitive: Verb = {
      text: verbData.infinitive,
      form: ['verb'],
      type: ['infinitive'],
      ...(irregular && { irregular }),
      ...(separable && { separable }),
    };

    // Create verb forms
    const verbForms: Verb[] = [];
    if (verbData.verbForms) {
      for (const [key, value] of Object.entries(verbData.verbForms)) {
        const form: Form[] = ['verb'];
        const type: VerbTypes[] = [
          VerbTypesSchema.parse(key.toLowerCase().replace(/_/g, ' ')),
        ];
        const _relationships: Relationship[] = [
          {
            type: VerbConjugationRelationshipsSchema.parse(
              `${key}_OF`.toUpperCase(),
            ),
            target: infinitive.text,
          },
        ];

        value?.forEach((text) => {
          verbForms.push({
            text,
            form,
            type,
            _relationships,
            ...(irregular && { irregular }),
            ...(separable && { separable }),
          });
        });
      }
    }

    // Create roots
    const roots: Word[] = [];
    verbData.ROOT?.forEach((text) => {
      roots.push({
        text,
        _relationships: [
          {
            type: 'HAS_ROOT',
            target: infinitive.text,
          },
        ],
      });
    });

    return [infinitive, ...verbForms, ...roots];
  }
}
