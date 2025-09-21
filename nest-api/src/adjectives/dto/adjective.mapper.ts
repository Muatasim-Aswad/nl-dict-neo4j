import { Injectable } from '@nestjs/common';
import {
  Form,
  AdjectiveTypes,
  AdjectiveTypesSchema,
  DegreeRelationshipsSchema,
  RelationshipTypes,
} from '../../common/enums';
import { Adjective, Word, Relationship } from '../../common/models';
import { CreateAdjectiveType } from './adjective.dto';

@Injectable()
export class AdjectiveMapper {
  mapCreateAdjectiveToEntities(
    adjectiveData: CreateAdjectiveType,
  ): (Adjective | Word)[] {
    const irregular = adjectiveData.metadata?.irregular || false;

    // Create base adjective
    const base: Adjective = {
      text: adjectiveData.base,
      form: ['adjective'],
      type: ['base'],
      ...(irregular && { irregular }),
    };

    // Create adjective forms
    const adjectiveForms: Adjective[] = [];
    if (adjectiveData.adjectiveForms) {
      for (const [key, value] of Object.entries(adjectiveData.adjectiveForms)) {
        const form: Form[] = ['adjective'];
        const type: AdjectiveTypes[] = [
          AdjectiveTypesSchema.parse(key.toLowerCase().replace(/_/g, ' ')),
        ];

        // Determine the correct relationship type and target
        let relationshipType: RelationshipTypes;
        let relationshipTarget: string;

        if (!key.includes('inflected')) {
          // Non-inflected forms (comparative, superlative) relate to base
          relationshipType = DegreeRelationshipsSchema.parse(
            `${key}_OF`.toUpperCase(),
          );
          relationshipTarget = base.text;
        } else {
          // Inflected forms relate to their respective base forms
          relationshipType = 'INFLECTION_OF';
          if (key.includes('superlative')) {
            // superlative_inflected should point to superlative forms
            relationshipTarget = adjectiveData.adjectiveForms
              .superlative?.[0] as string;
          } else if (key.includes('comparative')) {
            // comparative_inflected should point to comparative forms
            relationshipTarget = adjectiveData.adjectiveForms
              .comparative?.[0] as string;
          } else {
            // base_inflected should point to base
            relationshipTarget = base.text;
          }
        }

        const _relationships: Relationship[] = [
          {
            type: relationshipType,
            target: relationshipTarget,
          },
        ];

        value?.forEach((text) => {
          adjectiveForms.push({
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
    adjectiveData.ROOT?.forEach((text) => {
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

    adjectiveForms.forEach((word) => {
      console.log(word._relationships);
    });

    return [base, ...adjectiveForms, ...roots];
  }
}
