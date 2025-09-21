import { Module } from '@nestjs/common';
import { VerbController } from './verb.controller';
import { VerbService } from './verb.service';
import { VerbRepository } from './verb.repository';
import { VerbMapper } from './dto/verb.mapper';
import { Neo4jService } from '../neo4j/neo4j.service';

@Module({
  controllers: [VerbController],
  providers: [VerbService, VerbRepository, VerbMapper, Neo4jService],
  exports: [VerbService],
})
export class VerbModule {}
