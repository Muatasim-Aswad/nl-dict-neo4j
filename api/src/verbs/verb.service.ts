import { Injectable } from '@nestjs/common';
import { CreateVerbType } from './dto/verb.dto';
import { VerbRepository } from './verb.repository';
import { VerbMapper } from './dto/verb.mapper';

@Injectable()
export class VerbService {
  constructor(
    private verbRepository: VerbRepository,
    private verbMapper: VerbMapper,
  ) {}

  async createVerb(createVerbDto: CreateVerbType): Promise<true> {
    // Map DTO to entities
    const nodes = this.verbMapper.mapCreateVerbToEntities(createVerbDto);
    // Insert the verb
    await this.verbRepository.insertVerb(createVerbDto.infinitive, nodes);
    // Return the created verb with timestamp
    return true;
  }

  async createMultipleVerbs(verbs: CreateVerbType[]): Promise<true[]> {
    const results: true[] = [];
    const errors: string[] = [];

    for (const verb of verbs) {
      try {
        const result = await this.createVerb(verb);
        results.push(result);
      } catch (error) {
        errors.push(
          `Failed to create verb "${verb.infinitive}": ${error instanceof Error ? error.message : 'Unknown error'}`,
        );
      }
    }

    if (errors.length > 0) {
      console.warn('Some verbs failed to create:', errors);
    }

    return results;
  }
}
