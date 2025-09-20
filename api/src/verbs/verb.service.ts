import { Injectable, BadRequestException } from '@nestjs/common';
import { CreateVerbType } from './dto/verb.dto';
import { VerbRepository } from './verb.repository';

@Injectable()
export class VerbService {
  constructor(private verbRepository: VerbRepository) {}

  async createVerb(createVerbDto: CreateVerbType): Promise<true> {
    try {
      // Insert the verb
      await this.verbRepository.insertVerb(createVerbDto);

      // Return the created verb with timestamp
      return true;
    } catch (error) {
      if (error instanceof BadRequestException) {
        throw error;
      }
      throw new BadRequestException(
        `Failed to create verb: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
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

  async testConnection(): Promise<{ message: string; timestamp: Date }> {
    try {
      // Use the Neo4jService to test the connection directly
      const session = this.verbRepository['neo4jService'].getSession();
      try {
        const result = await session.run('RETURN "Hello Neo4j!" as message');
        const message = result.records[0].get('message') as string;
        return {
          message: `Database connection successful: ${message}`,
          timestamp: new Date(),
        };
      } finally {
        await session.close();
      }
    } catch (error) {
      throw new BadRequestException(
        `Database connection failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }
}
