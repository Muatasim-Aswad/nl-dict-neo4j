import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import {
  CreateWordType,
  CreateNounType,
  CreateAdjectiveType,
  CreateAdverbType,
  WordResponse,
  WordWithRelationshipsResponse,
} from './dto/word.dto';
import { WordRepository } from './word.repository';

@Injectable()
export class WordService {
  constructor(private wordRepository: WordRepository) {}

  async createWord(createWordDto: CreateWordType): Promise<true> {
    try {
      await this.wordRepository.insertWord(createWordDto);
      return true;
    } catch (error) {
      if (error instanceof BadRequestException) {
        throw error;
      }
      throw new BadRequestException(
        `Failed to create word: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async createNoun(createNounDto: CreateNounType): Promise<true> {
    try {
      await this.wordRepository.insertNoun(createNounDto);
      return true;
    } catch (error) {
      if (error instanceof BadRequestException) {
        throw error;
      }
      throw new BadRequestException(
        `Failed to create noun: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async createAdjective(
    createAdjectiveDto: CreateAdjectiveType,
  ): Promise<true> {
    try {
      await this.wordRepository.insertAdjective(createAdjectiveDto);
      return true;
    } catch (error) {
      if (error instanceof BadRequestException) {
        throw error;
      }
      throw new BadRequestException(
        `Failed to create adjective: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async createAdverb(createAdverbDto: CreateAdverbType): Promise<true> {
    try {
      await this.wordRepository.insertAdverb(createAdverbDto);
      return true;
    } catch (error) {
      if (error instanceof BadRequestException) {
        throw error;
      }
      throw new BadRequestException(
        `Failed to create adverb: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async createMultipleWords(words: CreateWordType[]): Promise<true[]> {
    const results: true[] = [];
    const errors: string[] = [];

    for (const word of words) {
      try {
        const result = await this.createWord(word);
        results.push(result);
      } catch (error) {
        errors.push(
          `Failed to create word "${word.text}": ${error instanceof Error ? error.message : 'Unknown error'}`,
        );
      }
    }

    if (errors.length > 0) {
      console.warn('Some words failed to create:', errors);
    }

    return results;
  }

  async getWord(text: string): Promise<WordResponse> {
    try {
      const word = await this.wordRepository.getWord(text);
      if (!word) {
        throw new NotFoundException(`Word "${text}" not found`);
      }
      return word;
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(
        `Failed to get word: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async getWordWithRelationships(
    text: string,
    degree: 1 | 2 = 1,
  ): Promise<WordWithRelationshipsResponse> {
    try {
      const word = await this.wordRepository.getWordWithRelationships(
        text,
        degree,
      );
      if (!word) {
        throw new NotFoundException(`Word "${text}" not found`);
      }
      return word;
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(
        `Failed to get word with relationships: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async testConnection(): Promise<{ message: string; timestamp: Date }> {
    try {
      // Use the Neo4jService to test the connection directly via repository
      const session = this.wordRepository['neo4jService'].getSession();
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
