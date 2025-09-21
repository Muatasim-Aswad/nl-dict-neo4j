import { Injectable } from '@nestjs/common';
import { Noun, Word } from '../common/models';
import { Neo4jService } from '../neo4j/neo4j.service';

@Injectable()
export class NounRepository {
  constructor(private neo4jService: Neo4jService) {}

  async insertNoun(singular: string, nodes: (Noun | Word)[]): Promise<void> {
    const session = this.neo4jService.getSession();
    try {
      // Start transaction
      await session.executeWrite(async (tx) => {
        const params = { words: nodes, singular };

        await tx.run(
          `
        MERGE (singular:Word {text: $singular})
        
        WITH singular
        UNWIND $words as word
        MERGE (w:Word {text: word.text})
        SET 
          w.form = apoc.coll.toSet(COALESCE(w.form, []) + word.form),
          w.type = apoc.coll.toSet(COALESCE(w.type, []) + word.type),
          w.irregular = CASE WHEN word.irregular IS NOT NULL THEN COALESCE(w.irregular, word.irregular) ELSE w.irregular END,
          w.article = CASE WHEN word.article IS NOT NULL THEN COALESCE(w.article, word.article) ELSE w.article END
        
        WITH singular, w, word
        
        // Create article relationships if article property exists
        FOREACH (ignored IN CASE WHEN word.article IS NOT NULL THEN [1] ELSE [] END |
          MERGE (article:Word {text: word.article, form: ['article']})
          MERGE (w)-[:ARTICLE_OF]->(article)
        )
        
        WITH singular, w, word
        UNWIND CASE WHEN size(word._relationships) > 0 THEN word._relationships ELSE [null] END as rel

        WITH singular, w, word, rel WHERE rel IS NOT NULL
        CALL apoc.merge.relationship(w, rel.type, {}, {}, singular) YIELD rel as createdRel
        RETURN count(DISTINCT w) as nodesProcessed, count(createdRel) as relationshipsCreated
        `,
          params,
        );
      });

      console.log(`✓ Successfully inserted noun with singular: ${singular}`);
    } catch (error) {
      console.error('❌ Error inserting noun:', error);
      throw error;
    } finally {
      await session.close();
    }
  }
}
