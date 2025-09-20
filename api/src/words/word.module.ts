import { Module } from '@nestjs/common';
import { WordController } from './word.controller';
import { WordService } from './word.service';
import { WordRepository } from './word.repository';
import { Neo4jService } from '../neo4j/neo4j.service';

@Module({
  controllers: [WordController],
  providers: [WordService, WordRepository, Neo4jService],
  exports: [WordService],
})
export class WordModule {}
