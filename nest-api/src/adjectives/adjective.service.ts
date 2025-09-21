import { Injectable } from '@nestjs/common';
import { CreateAdjectiveType } from './dto/adjective.dto';
import { AdjectiveRepository } from './adjective.repository';
import { AdjectiveMapper } from './dto/adjective.mapper';

@Injectable()
export class AdjectiveService {
  constructor(
    private adjectiveRepository: AdjectiveRepository,
    private adjectiveMapper: AdjectiveMapper,
  ) {}

  async createAdjective(
    createAdjectiveDto: CreateAdjectiveType,
  ): Promise<true> {
    // Map DTO to entities
    const nodes =
      this.adjectiveMapper.mapCreateAdjectiveToEntities(createAdjectiveDto);
    // Insert the adjective
    await this.adjectiveRepository.insertAdjective(
      createAdjectiveDto.base,
      nodes,
    );
    // Return the created adjective with timestamp
    return true;
  }

  async createMultipleAdjectives(
    adjectives: CreateAdjectiveType[],
  ): Promise<true[]> {
    return Promise.all(
      adjectives.map((adjective) => this.createAdjective(adjective)),
    );
  }
}
