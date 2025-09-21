import { Module } from '@nestjs/common';
import { AdverbController } from './adverb.controller';
import { AdverbService } from './adverb.service';
import { AdverbRepository } from './adverb.repository';
import { AdverbMapper } from './dto/adverb.mapper';
import { Neo4jService } from '../neo4j/neo4j.service';

@Module({
  controllers: [AdverbController],
  providers: [AdverbService, AdverbRepository, AdverbMapper, Neo4jService],
  exports: [AdverbService],
})
export class AdverbModule {}
