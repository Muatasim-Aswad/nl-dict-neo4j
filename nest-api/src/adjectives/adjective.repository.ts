import { Injectable } from '@nestjs/common';
import { Adjective, Word } from '../common/models';
import { Neo4jService } from '../neo4j/neo4j.service';

@Injectable()
export class AdjectiveRepository {
  constructor(private neo4jService: Neo4jService) {}

  async insertAdjective(
    base: string,
    nodes: (Adjective | Word)[],
  ): Promise<void> {
    const session = this.neo4jService.getSession();
    try {
      // Start transaction
      await session.executeWrite(async (tx) => {
        const params = { words: nodes, base };

        // Phase 1: Create all word nodes first (including target words from relationships)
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
        
        // Also create target word nodes for relationships
        WITH base, w, word
        UNWIND CASE WHEN size(word._relationships) > 0 THEN word._relationships ELSE [null] END as rel
        
        WITH base, w, word, rel WHERE rel IS NOT NULL
        MERGE (target:Word {text: rel.target})
        
        RETURN count(DISTINCT w) as nodesProcessed
        `,
          params,
        );

        // Phase 2: Create relationships after all nodes exist
        await tx.run(
          `
        UNWIND $words as word
        MATCH (w:Word {text: word.text})
        
        WITH w, word
        UNWIND CASE WHEN size(word._relationships) > 0 THEN word._relationships ELSE [null] END as rel

        WITH w, word, rel WHERE rel IS NOT NULL
        MATCH (target:Word {text: rel.target})
        CALL apoc.merge.relationship(w, rel.type, {}, {}, target) YIELD rel as createdRel
        RETURN count(createdRel) as relationshipsCreated
        `,
          params,
        );
      });

      console.log(`✓ Successfully inserted adjective with base: ${base}`);
    } catch (error) {
      console.error('❌ Error inserting adjective:', error);
      throw error;
    } finally {
      await session.close();
    }
  }
}
