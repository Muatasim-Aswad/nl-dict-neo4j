import { Injectable } from '@nestjs/common';
import { CreateAdverbType } from './dto/adverb.dto';
import { AdverbRepository } from './adverb.repository';
import { AdverbMapper } from './dto/adverb.mapper';

@Injectable()
export class AdverbService {
  constructor(
    private adverbRepository: AdverbRepository,
    private adverbMapper: AdverbMapper,
  ) {}

  async createAdverb(createAdverbDto: CreateAdverbType): Promise<true> {
    // Map DTO to entities
    const nodes = this.adverbMapper.mapCreateAdverbToEntities(createAdverbDto);
    // Insert the adverb
    await this.adverbRepository.insertAdverb(createAdverbDto.base, nodes);
    // Return the created adverb with timestamp
    return true;
  }

  async createMultipleAdverbs(adverbs: CreateAdverbType[]): Promise<true[]> {
    return Promise.all(adverbs.map((adverb) => this.createAdverb(adverb)));
  }
}
