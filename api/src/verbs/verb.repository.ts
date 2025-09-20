import { Injectable } from '@nestjs/common';
import { Form, VerbTypes, isVerbType } from '../common/enums';
import { Verb, Word, Relationship } from '../common/models';
import { CreateVerbType } from './dto/verb.dto';
import { Neo4jService } from '../neo4j/neo4j.service';

@Injectable()
export class VerbRepository {
  constructor(private neo4jService: Neo4jService) {}

  async insertVerb(verbData: CreateVerbType): Promise<void> {
    if (!verbData.infinitive || verbData.infinitive.length === 0) {
      throw new Error('INFINITIVE is required as the central form');
    }

    const irregular = verbData.metadata?.irregular || false;
    const separable = verbData.metadata?.separable || false;

    const session = this.neo4jService.getSession();

    try {
      const infinitive = {
        text: verbData.infinitive,
        form: [Form.Verb],
        type: [VerbTypes.Infinitive],
        ...(irregular && { irregular }),
        ...(separable && { separable }),
      } as const satisfies Verb;

      const verbForms: Verb[] = [];

      if (verbData.verbForms) {
        for (const [key, value] of Object.entries(verbData.verbForms)) {
          const form = [Form.Verb];

          // Infer the validate type
          const transformedType = key.toLowerCase().replace(/_/g, ' ');
          if (!isVerbType(transformedType))
            throw new Error(
              `Invalid verb type: ${transformedType} for key: ${key}`,
            );
          const type: VerbTypes[] = [transformedType];

          // Create relationships using the KEY_OF convention
          const _relationships: Relationship[] = [
            {
              type: `${key}_OF`,
              target: infinitive.text,
            },
          ];

          // Add all forms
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

      const roots: Word[] = [];

      verbData.ROOT?.forEach((text) => {
        roots.push({
          text,
          _relationships: [
            {
              type: 'ROOT_OF',
              target: infinitive.text,
            },
          ],
        });
      });

      // Start transaction
      await session.executeWrite(async (tx) => {
        // Collect all word objects with their relationships
        const words = [infinitive, ...verbForms, ...roots];
        console.log('Words to insert:', words);

        await tx.run(
          `
        MERGE (infinitive:Word {text: $infinitive})
        
        WITH infinitive
        UNWIND $words as word
        MERGE (w:Word {text: word.text})
        SET 
          w.form = apoc.coll.toSet(COALESCE(w.form, []) + word.form),
          w.type = apoc.coll.toSet(COALESCE(w.type, []) + word.type),
          w.irregular = CASE WHEN word.irregular IS NOT NULL THEN COALESCE(w.irregular, word.irregular) ELSE w.irregular END,
          w.separable = CASE WHEN word.separable IS NOT NULL THEN COALESCE(w.separable, word.separable) ELSE w.separable END
        
        WITH infinitive, w, word
        UNWIND CASE WHEN size(word._relationships) > 0 THEN word._relationships ELSE [null] END as rel

        WITH infinitive, w, word, rel WHERE rel IS NOT NULL
        CALL apoc.merge.relationship(w, rel.type, {}, {}, infinitive) YIELD rel as createdRel
        RETURN count(DISTINCT w) as nodesProcessed, count(createdRel) as relationshipsCreated
        `,
          {
            words,
            infinitive: infinitive.text,
          },
        );
      });

      console.log(
        `✓ Successfully inserted verb with infinitive: ${verbData.infinitive}`,
      );
    } catch (error) {
      console.error('❌ Error inserting verb:', error);
      throw error;
    } finally {
      await session.close();
    }
  }
}
