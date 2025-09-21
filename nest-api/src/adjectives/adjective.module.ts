import { Module } from '@nestjs/common';
import { AdjectiveController } from './adjective.controller';
import { AdjectiveService } from './adjective.service';
import { AdjectiveRepository } from './adjective.repository';
import { AdjectiveMapper } from './dto/adjective.mapper';
import { Neo4jService } from '../neo4j/neo4j.service';

@Module({
  controllers: [AdjectiveController],
  providers: [
    AdjectiveService,
    AdjectiveRepository,
    AdjectiveMapper,
    Neo4jService,
  ],
  exports: [AdjectiveService],
})
export class AdjectiveModule {}
