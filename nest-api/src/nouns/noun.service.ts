import { Injectable } from '@nestjs/common';
import { CreateNounType } from './dto/noun.dto';
import { NounRepository } from './noun.repository';
import { NounMapper } from './dto/noun.mapper';

@Injectable()
export class NounService {
  constructor(
    private nounRepository: NounRepository,
    private nounMapper: NounMapper,
  ) {}

  async createNoun(createNounDto: CreateNounType): Promise<true> {
    // Map DTO to entities
    const nodes = this.nounMapper.mapCreateNounToEntities(createNounDto);
    // Insert the noun
    await this.nounRepository.insertNoun(createNounDto.singular, nodes);
    // Return the created noun with timestamp
    return true;
  }

  async createMultipleNouns(nouns: CreateNounType[]): Promise<true[]> {
    return Promise.all(nouns.map((noun) => this.createNoun(noun)));
  }
}
