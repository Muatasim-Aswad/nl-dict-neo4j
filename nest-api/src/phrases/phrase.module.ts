import { Module } from '@nestjs/common';
import { PhraseController } from './phrase.controller';
import { PhraseService } from './phrase.service';
import { PhraseRepository } from './phrase.repository';
import { Neo4jService } from '../neo4j/neo4j.service';

@Module({
  controllers: [PhraseController],
  providers: [PhraseService, PhraseRepository, Neo4jService],
  exports: [PhraseService],
})
export class PhraseModule {}
