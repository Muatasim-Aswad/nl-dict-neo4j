import { Injectable } from '@nestjs/common';
import { Form, NounTypes, AdjectiveTypes, AdverbTypes } from '../common/enums';
import { Word, Noun, Adjective, Adverb, Relationship } from '../common/models';
import {
  CreateWordType,
  CreateNounType,
  CreateAdjectiveType,
  CreateAdverbType,
  WordResponse,
  WordWithRelationshipsResponse,
} from './dto/word.dto';
import { Neo4jService } from '../neo4j/neo4j.service';

@Injectable()
export class WordRepository {
  constructor(private neo4jService: Neo4jService) {}

  async insertWord(wordData: CreateWordType): Promise<void> {
    if (!wordData.text || wordData.text.length === 0) {
      throw new Error('Word text is required');
    }

    const session = this.neo4jService.getSession();

    try {
      const word: Word = {
        text: wordData.text,
        form: wordData.form?.map((f) => f as Form) || [Form.Noun], // Default to noun if no form specified
        ...(wordData.irregular && { irregular: wordData.irregular }),
      };

      // Prepare relationships if they exist
      const relationships: Relationship[] = wordData.relationships || [];

      await session.executeWrite(async (tx) => {
        await tx.run(
          `
          MERGE (w:Word {text: $word.text})
          SET 
            w.form = apoc.coll.toSet(COALESCE(w.form, []) + $word.form),
            w.irregular = CASE WHEN $word.irregular IS NOT NULL THEN COALESCE(w.irregular, $word.irregular) ELSE w.irregular END
          
          WITH w
          UNWIND CASE WHEN size($relationships) > 0 THEN $relationships ELSE [null] END as rel
          
          WITH w, rel WHERE rel IS NOT NULL
          MERGE (target:Word {text: rel.target})
          WITH w, rel, target
          CALL apoc.merge.relationship(w, rel.type, {}, {}, target) YIELD rel as createdRel
          RETURN count(DISTINCT w) as nodesProcessed, count(createdRel) as relationshipsCreated
          `,
          {
            word,
            relationships,
          },
        );
      });

      console.log(`✓ Successfully inserted word: ${wordData.text}`);
    } catch (error) {
      console.error('❌ Error inserting word:', error);
      throw error;
    } finally {
      await session.close();
    }
  }

  async insertNoun(nounData: CreateNounType): Promise<void> {
    if (!nounData.text || nounData.text.length === 0) {
      throw new Error('Noun text is required');
    }

    const session = this.neo4jService.getSession();

    try {
      const noun: Noun = {
        text: nounData.text,
        form: nounData.form?.map((f) => f as Form) || [Form.Noun],
        type: nounData.type as NounTypes[],
        ...(nounData.article && { article: nounData.article }),
        ...(nounData.irregular && { irregular: nounData.irregular }),
      };

      const relationships: Relationship[] = nounData.relationships || [];

      await session.executeWrite(async (tx) => {
        await tx.run(
          `
          MERGE (w:Word {text: $noun.text})
          SET 
            w.form = apoc.coll.toSet(COALESCE(w.form, []) + $noun.form),
            w.type = apoc.coll.toSet(COALESCE(w.type, []) + COALESCE($noun.type, [])),
            w.article = CASE WHEN $noun.article IS NOT NULL THEN COALESCE(w.article, $noun.article) ELSE w.article END,
            w.irregular = CASE WHEN $noun.irregular IS NOT NULL THEN COALESCE(w.irregular, $noun.irregular) ELSE w.irregular END
          
          // Create article relationship if article is provided
          WITH w
          FOREACH (articleText IN CASE WHEN $noun.article IS NOT NULL THEN [$noun.article] ELSE [] END |
            MERGE (article:Word {text: articleText})
            MERGE (article)-[:ARTICLE_OF]->(w)
          )
          
          WITH w
          UNWIND CASE WHEN size($relationships) > 0 THEN $relationships ELSE [null] END as rel
          
          WITH w, rel WHERE rel IS NOT NULL
          MERGE (target:Word {text: rel.target})
          WITH w, rel, target
          CALL apoc.merge.relationship(w, rel.type, {}, {}, target) YIELD rel as createdRel
          RETURN count(DISTINCT w) as nodesProcessed, count(createdRel) as relationshipsCreated
          `,
          {
            noun,
            relationships,
          },
        );
      });

      console.log(`✓ Successfully inserted noun: ${nounData.text}`);
    } catch (error) {
      console.error('❌ Error inserting noun:', error);
      throw error;
    } finally {
      await session.close();
    }
  }

  async insertAdjective(adjectiveData: CreateAdjectiveType): Promise<void> {
    if (!adjectiveData.text || adjectiveData.text.length === 0) {
      throw new Error('Adjective text is required');
    }

    const session = this.neo4jService.getSession();

    try {
      const adjective: Adjective = {
        text: adjectiveData.text,
        form: adjectiveData.form?.map((f) => f as Form) || [Form.Adjective],
        type: adjectiveData.type as AdjectiveTypes[],
        ...(adjectiveData.irregular && { irregular: adjectiveData.irregular }),
      };

      const relationships: Relationship[] = adjectiveData.relationships || [];

      await session.executeWrite(async (tx) => {
        await tx.run(
          `
          MERGE (w:Word {text: $adjective.text})
          SET 
            w.form = apoc.coll.toSet(COALESCE(w.form, []) + $adjective.form),
            w.type = apoc.coll.toSet(COALESCE(w.type, []) + COALESCE($adjective.type, [])),
            w.irregular = CASE WHEN $adjective.irregular IS NOT NULL THEN COALESCE(w.irregular, $adjective.irregular) ELSE w.irregular END
          
          WITH w
          UNWIND CASE WHEN size($relationships) > 0 THEN $relationships ELSE [null] END as rel
          
          WITH w, rel WHERE rel IS NOT NULL
          MERGE (target:Word {text: rel.target})
          WITH w, rel, target
          CALL apoc.merge.relationship(w, rel.type, {}, {}, target) YIELD rel as createdRel
          RETURN count(DISTINCT w) as nodesProcessed, count(createdRel) as relationshipsCreated
          `,
          {
            adjective,
            relationships,
          },
        );
      });

      console.log(`✓ Successfully inserted adjective: ${adjectiveData.text}`);
    } catch (error) {
      console.error('❌ Error inserting adjective:', error);
      throw error;
    } finally {
      await session.close();
    }
  }

  async insertAdverb(adverbData: CreateAdverbType): Promise<void> {
    if (!adverbData.text || adverbData.text.length === 0) {
      throw new Error('Adverb text is required');
    }

    const session = this.neo4jService.getSession();

    try {
      const adverb: Adverb = {
        text: adverbData.text,
        form: adverbData.form?.map((f) => f as Form) || [Form.Adverb],
        type: adverbData.type as AdverbTypes[],
        ...(adverbData.irregular && { irregular: adverbData.irregular }),
      };

      const relationships: Relationship[] = adverbData.relationships || [];

      await session.executeWrite(async (tx) => {
        await tx.run(
          `
          MERGE (w:Word {text: $adverb.text})
          SET 
            w.form = apoc.coll.toSet(COALESCE(w.form, []) + $adverb.form),
            w.type = apoc.coll.toSet(COALESCE(w.type, []) + COALESCE($adverb.type, [])),
            w.irregular = CASE WHEN $adverb.irregular IS NOT NULL THEN COALESCE(w.irregular, $adverb.irregular) ELSE w.irregular END
          
          WITH w
          UNWIND CASE WHEN size($relationships) > 0 THEN $relationships ELSE [null] END as rel
          
          WITH w, rel WHERE rel IS NOT NULL
          MERGE (target:Word {text: rel.target})
          WITH w, rel, target
          CALL apoc.merge.relationship(w, rel.type, {}, {}, target) YIELD rel as createdRel
          RETURN count(DISTINCT w) as nodesProcessed, count(createdRel) as relationshipsCreated
          `,
          {
            adverb,
            relationships,
          },
        );
      });

      console.log(`✓ Successfully inserted adverb: ${adverbData.text}`);
    } catch (error) {
      console.error('❌ Error inserting adverb:', error);
      throw error;
    } finally {
      await session.close();
    }
  }

  async getWord(text: string): Promise<WordResponse | null> {
    const session = this.neo4jService.getSession();

    try {
      const result = await session.run(
        `
        MATCH (w:Word {text: $text})
        RETURN w.text as text, w.form as form, w.type as type, 
               w.irregular as irregular, w.article as article, w.separable as separable
        `,
        { text },
      );

      if (result.records.length === 0) {
        return null;
      }

      const record = result.records[0];
      return {
        text: record.get('text') as string,
        form: record.get('form') as string[],
        type: record.get('type') as string[],
        irregular: record.get('irregular') as boolean,
        article: record.get('article') as 'de' | 'het',
        separable: record.get('separable') as boolean,
      };
    } catch (error) {
      console.error('❌ Error fetching word:', error);
      throw error;
    } finally {
      await session.close();
    }
  }

  async getWordWithRelationships(
    text: string,
    degree: 1 | 2 = 1,
  ): Promise<WordWithRelationshipsResponse | null> {
    const session = this.neo4jService.getSession();

    try {
      let query: string;

      if (degree === 1) {
        query = `
        MATCH (w:Word {text: $text})
        OPTIONAL MATCH (w)-[r]->(related:Word)
        RETURN w.text as text, w.form as form, w.type as type, 
               w.irregular as irregular, w.article as article, w.separable as separable,
               collect({type: type(r), target: related.text, targetForm: related.form, 
                       targetType: related.type, targetIrregular: related.irregular,
                       targetArticle: related.article, targetSeparable: related.separable}) as relationships
        `;
      } else {
        query = `
        MATCH (w:Word {text: $text})
        OPTIONAL MATCH (w)-[r1]->(first:Word)
        OPTIONAL MATCH (first)-[r2]->(second:Word)
        RETURN w.text as text, w.form as form, w.type as type, 
               w.irregular as irregular, w.article as article, w.separable as separable,
               collect(DISTINCT {type: type(r1), target: first.text, targetForm: first.form, 
                       targetType: first.type, targetIrregular: first.irregular,
                       targetArticle: first.article, targetSeparable: first.separable}) +
               collect(DISTINCT {type: type(r2), target: second.text, targetForm: second.form, 
                       targetType: second.type, targetIrregular: second.irregular,
                       targetArticle: second.article, targetSeparable: second.separable}) as relationships
        `;
      }

      const result = await session.run(query, { text });

      if (result.records.length === 0) {
        return null;
      }

      const record = result.records[0];

      const relationships = (record.get('relationships') as any[]).filter(
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        (rel: any) => rel.target !== null,
      );

      return {
        text: record.get('text') as string,
        form: record.get('form') as string[],
        type: record.get('type') as string[],
        irregular: record.get('irregular') as boolean,
        article: record.get('article') as 'de' | 'het',
        separable: record.get('separable') as boolean,

        relationships: relationships.map((rel: any) => ({
          // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
          type: rel.type as string,
          // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
          target: rel.target as string,
        })),

        relatedWords: relationships.map((rel: any) => ({
          // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
          text: rel.target as string,
          // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
          form: rel.targetForm as string[],
          // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
          type: rel.targetType as string[],
          // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
          irregular: rel.targetIrregular as boolean,
          // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
          article: rel.targetArticle as 'de' | 'het',
          // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
          separable: rel.targetSeparable as boolean,
        })),
      };
    } catch (error) {
      console.error('❌ Error fetching word with relationships:', error);
      throw error;
    } finally {
      await session.close();
    }
  }
}
