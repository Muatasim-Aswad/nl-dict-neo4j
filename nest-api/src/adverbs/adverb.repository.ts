import { Injectable } from '@nestjs/common';
import { Adverb, Word } from '../common/models';
import { Neo4jService } from '../neo4j/neo4j.service';

@Injectable()
export class AdverbRepository {
  constructor(private neo4jService: Neo4jService) {}

  async insertAdverb(base: string, nodes: (Adverb | Word)[]): Promise<void> {
    const session = this.neo4jService.getSession();
    try {
      // Start transaction
      await session.executeWrite(async (tx) => {
        const params = { words: nodes, base };

        await tx.run(
          `
        MERGE (base:Word {text: $base})
        
        WITH base
        UNWIND $words as word
        MERGE (w:Word {text: word.text})
        SET 
          w.form = apoc.coll.toSet(COALESCE(w.form, []) + word.form),
          w.type = apoc.coll.toSet(COALESCE(w.type, []) + word.type),
          w.irregular = CASE WHEN word.irregular IS NOT NULL THEN COALESCE(w.irregular, word.irregular) ELSE w.irregular END
        
        WITH base, w, word
        UNWIND CASE WHEN size(word._relationships) > 0 THEN word._relationships ELSE [null] END as rel

        WITH base, w, word, rel WHERE rel IS NOT NULL
        CALL apoc.merge.relationship(w, rel.type, {}, {}, base) YIELD rel as createdRel
        RETURN count(DISTINCT w) as nodesProcessed, count(createdRel) as relationshipsCreated
        `,
          params,
        );
      });

      console.log(`✓ Successfully inserted adverb with base: ${base}`);
    } catch (error) {
      console.error('❌ Error inserting adverb:', error);
      throw error;
    } finally {
      await session.close();
    }
  }
}
