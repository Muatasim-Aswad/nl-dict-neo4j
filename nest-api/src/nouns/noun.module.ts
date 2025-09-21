import { Module } from '@nestjs/common';
import { NounController } from './noun.controller';
import { NounService } from './noun.service';
import { NounRepository } from './noun.repository';
import { NounMapper } from './dto/noun.mapper';
import { Neo4jService } from '../neo4j/neo4j.service';

@Module({
  controllers: [NounController],
  providers: [NounService, NounRepository, NounMapper, Neo4jService],
  exports: [NounService],
})
export class NounModule {}
