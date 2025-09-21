import { Injectable } from '@nestjs/common';
import { Word } from '../common/models';
import { Neo4jService } from '../neo4j/neo4j.service';
import { WordResponseType, WordWithRelationshipsType } from './dto/word.dto';
import { int } from 'neo4j-driver';
import { isUndirectedRelationship } from '../common/enums';

@Injectable()
export class WordRepository {
  constructor(private neo4jService: Neo4jService) {}

  async insertWord(word: Word): Promise<void> {
    const session = this.neo4jService.getSession();
    try {
      await session.executeWrite(async (tx) => {
        const params = { word };

        await tx.run(
          `
        MERGE (w:Word {text: $word.text})
        SET 
          w.form = apoc.coll.toSet(COALESCE(w.form, []) + COALESCE($word.form, [])),
          w.irregular = CASE WHEN $word.irregular IS NOT NULL THEN COALESCE(w.irregular, $word.irregular) ELSE w.irregular END
        `,
          params,
        );

        // Handle relationships separately to avoid duplicates for undirected relationships
        if (word._relationships && word._relationships.length > 0) {
          for (const relationship of word._relationships) {
            const relType = relationship.type;

            if (isUndirectedRelationship(relType)) {
              // For undirected relationships, check if the reverse relationship already exists
              // If it does, skip creating this one to avoid duplicates
              await tx.run(
                `
                MATCH (w:Word {text: $sourceText})
                MERGE (target:Word {text: $targetText})
                
                WITH w, target
                OPTIONAL MATCH (target)-[existing]->(w)
                WHERE type(existing) = $relType
                
                WITH w, target, existing
                WHERE existing IS NULL
                
                WITH w, target
                CALL apoc.merge.relationship(w, $relType, {}, {}, target) YIELD rel as createdRel
                RETURN count(createdRel) as relationshipsCreated
                `,
                {
                  sourceText: word.text,
                  targetText: relationship.target,
                  relType: relType,
                },
              );
            } else {
              // For directed relationships, create normally
              await tx.run(
                `
                MATCH (w:Word {text: $sourceText})
                MERGE (target:Word {text: $targetText})
                
                WITH w, target
                CALL apoc.merge.relationship(w, $relType, {}, {}, target) YIELD rel as createdRel
                RETURN count(createdRel) as relationshipsCreated
                `,
                {
                  sourceText: word.text,
                  targetText: relationship.target,
                  relType: relType,
                },
              );
            }
          }
        }
      });

      console.log(`✓ Successfully inserted word: ${word.text}`);
    } catch (error) {
      console.error('❌ Error inserting word:', error);
      throw error;
    } finally {
      await session.close();
    }
  }

  async findWord(text: string): Promise<WordResponseType | null> {
    const session = this.neo4jService.getSession();
    try {
      const result = await session.executeRead(async (tx) => {
        return await tx.run(
          `
        MATCH (w:Word {text: $text})
        RETURN w.text as text, w.form as form, w.type as type, 
               w.irregular as irregular, w.separable as separable, w.article as article
        `,
          { text },
        );
      });

      if (result.records.length === 0) {
        return null;
      }

      const record = result.records[0];
      return {
        text: record.get('text'),
        form: record.get('form') || undefined,
        type: record.get('type') || undefined,
        irregular: record.get('irregular') || undefined,
        separable: record.get('separable') || undefined,
        article: record.get('article') || undefined,
      };
    } catch (error) {
      console.error('❌ Error finding word:', error);
      throw error;
    } finally {
      await session.close();
    }
  }

  async findWords(
    limit: number = 50,
    offset: number = 0,
  ): Promise<WordResponseType[]> {
    const session = this.neo4jService.getSession();
    try {
      const result = await session.executeRead(async (tx) => {
        return await tx.run(
          `
        MATCH (w:Word)
        RETURN w.text as text, w.form as form, w.type as type, 
               w.irregular as irregular, w.separable as separable, w.article as article
        ORDER BY w.text
        SKIP $offset
        LIMIT $limit
        `,
          { limit: int(limit), offset: int(offset) },
        );
      });

      return result.records.map((record) => ({
        text: record.get('text'),
        form: record.get('form') || undefined,
        type: record.get('type') || undefined,
        irregular: record.get('irregular') || undefined,
        separable: record.get('separable') || undefined,
        article: record.get('article') || undefined,
      }));
    } catch (error) {
      console.error('❌ Error finding words:', error);
      throw error;
    } finally {
      await session.close();
    }
  }

  async findWordWithFirstDegreeRelationships(
    text: string,
  ): Promise<WordWithRelationshipsType | null> {
    const session = this.neo4jService.getSession();
    try {
      const result = await session.executeRead(async (tx) => {
        return await tx.run(
          `
        MATCH (w:Word {text: $text})
        OPTIONAL MATCH (w)-[r]-(related:Word)
        RETURN w.text as text, w.form as form, w.type as type, 
               w.irregular as irregular, w.separable as separable, w.article as article,
               COLLECT(CASE WHEN related IS NOT NULL THEN {
                 type: type(r),
                 target: {
                   text: related.text,
                   form: related.form,
                   type: related.type,
                   irregular: related.irregular,
                   separable: related.separable,
                   article: related.article
                 }
               } END) as relationships
        `,
          { text },
        );
      });

      if (result.records.length === 0) {
        return null;
      }

      const record = result.records[0];
      const relationships = record
        .get('relationships')
        .filter((rel: any) => rel !== null);

      return {
        text: record.get('text'),
        form: record.get('form') || undefined,
        type: record.get('type') || undefined,
        irregular: record.get('irregular') || undefined,
        separable: record.get('separable') || undefined,
        article: record.get('article') || undefined,
        relationships: relationships.length > 0 ? relationships : undefined,
      };
    } catch (error) {
      console.error(
        '❌ Error finding word with first degree relationships:',
        error,
      );
      throw error;
    } finally {
      await session.close();
    }
  }

  async findWordWithSecondDegreeRelationships(
    text: string,
  ): Promise<WordWithRelationshipsType | null> {
    const session = this.neo4jService.getSession();
    try {
      const result = await session.executeRead(async (tx) => {
        return await tx.run(
          `
        MATCH (w:Word {text: $text})
        OPTIONAL MATCH (w)-[r1]-(related1:Word)
        OPTIONAL MATCH (related1)-[r2]-(related2:Word)
        WHERE related2 <> w
        RETURN w.text as text, w.form as form, w.type as type, 
               w.irregular as irregular, w.separable as separable, w.article as article,
               COLLECT(DISTINCT CASE WHEN related1 IS NOT NULL THEN {
                 type: type(r1),
                 target: {
                   text: related1.text,
                   form: related1.form,
                   type: related1.type,
                   irregular: related1.irregular,
                   separable: related1.separable,
                   article: related1.article
                 }
               } END) + 
               COLLECT(DISTINCT CASE WHEN related2 IS NOT NULL THEN {
                 type: 'SECOND_DEGREE_' + type(r2),
                 target: {
                   text: related2.text,
                   form: related2.form,
                   type: related2.type,
                   irregular: related2.irregular,
                   separable: related2.separable,
                   article: related2.article
                 }
               } END) as relationships
        `,
          { text },
        );
      });

      if (result.records.length === 0) {
        return null;
      }

      const record = result.records[0];
      const relationships = record
        .get('relationships')
        .filter((rel: any) => rel !== null);

      return {
        text: record.get('text'),
        form: record.get('form') || undefined,
        type: record.get('type') || undefined,
        irregular: record.get('irregular') || undefined,
        separable: record.get('separable') || undefined,
        article: record.get('article') || undefined,
        relationships: relationships.length > 0 ? relationships : undefined,
      };
    } catch (error) {
      console.error(
        '❌ Error finding word with second degree relationships:',
        error,
      );
      throw error;
    } finally {
      await session.close();
    }
  }
}
