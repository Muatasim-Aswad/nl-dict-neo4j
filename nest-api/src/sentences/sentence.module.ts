import { Module } from '@nestjs/common';
import { SentenceController } from './sentence.controller';
import { SentenceService } from './sentence.service';
import { SentenceRepository } from './sentence.repository';
import { Neo4jService } from '../neo4j/neo4j.service';

@Module({
  controllers: [SentenceController],
  providers: [SentenceService, SentenceRepository, Neo4jService],
  exports: [SentenceService],
})
export class SentenceModule {}
