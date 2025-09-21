import { Injectable } from '@nestjs/common';
import { Verb, Word } from '../common/models';
import { Neo4jService } from '../neo4j/neo4j.service';

@Injectable()
export class VerbRepository {
  constructor(private neo4jService: Neo4jService) {}

  async insertVerb(infinitive: string, nodes: (Verb | Word)[]): Promise<void> {
    const session = this.neo4jService.getSession();
    try {
      // Start transaction
      await session.executeWrite(async (tx) => {
        const params = { words: nodes, infinitive };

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
          params,
        );
      });

      console.log(
        `✓ Successfully inserted verb with infinitive: ${infinitive}`,
      );
    } catch (error) {
      console.error('❌ Error inserting verb:', error);
      throw error;
    } finally {
      await session.close();
    }
  }
}
