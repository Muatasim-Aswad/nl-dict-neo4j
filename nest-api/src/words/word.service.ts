import { Injectable, NotFoundException } from '@nestjs/common';
import {
  CreateWordType,
  WordResponseType,
  WordWithRelationshipsType,
  ExtractWordsFromSentenceType,
} from './dto/word.dto';
import { WordRepository } from './word.repository';
import { Word } from '../common/models';

@Injectable()
export class WordService {
  constructor(private wordRepository: WordRepository) {}

  async createWord(createWordDto: CreateWordType): Promise<WordResponseType> {
    const word: Word = {
      text: createWordDto.text,
      form: createWordDto.form,
      ...(createWordDto.irregular && { irregular: createWordDto.irregular }),
      _relationships: createWordDto.relationships,
    };

    await this.wordRepository.insertWord(word);

    // Return the created word (without internal _relationships)
    return {
      text: word.text,
      form: word.form,
      irregular: word.irregular,
    };
  }

  async createMultipleWords(
    words: CreateWordType[],
  ): Promise<WordResponseType[]> {
    return Promise.all(words.map((word) => this.createWord(word)));
  }

  async findWord(text: string): Promise<WordResponseType> {
    const word = await this.wordRepository.findWord(text);
    if (!word) {
      throw new NotFoundException(`Word "${text}" not found`);
    }
    return word;
  }

  async findWords(
    limit: number = 50,
    offset: number = 0,
  ): Promise<WordResponseType[]> {
    return this.wordRepository.findWords(limit, offset);
  }

  async findWordWithFirstDegreeRelationships(
    text: string,
  ): Promise<WordWithRelationshipsType> {
    const word =
      await this.wordRepository.findWordWithFirstDegreeRelationships(text);
    if (!word) {
      throw new NotFoundException(`Word "${text}" not found`);
    }
    return word;
  }

  async findWordWithSecondDegreeRelationships(
    text: string,
  ): Promise<WordWithRelationshipsType> {
    const word =
      await this.wordRepository.findWordWithSecondDegreeRelationships(text);
    if (!word) {
      throw new NotFoundException(`Word "${text}" not found`);
    }
    return word;
  }

  async extractWordsFromSentence(
    extractWordsDto: ExtractWordsFromSentenceType,
  ): Promise<WordResponseType[]> {
    const words = this.extractWords(extractWordsDto.sentence);
    const createdWords: WordResponseType[] = [];

    for (const wordText of words) {
      const word: Word = {
        text: wordText,
        form: ['noun'], // Default form, could be improved with NLP
      };

      try {
        // Try to find existing word first
        const existingWord = await this.wordRepository.findWord(wordText);
        if (existingWord) {
          createdWords.push(existingWord);
        } else {
          // Create new word if it doesn't exist
          await this.wordRepository.insertWord(word);
          createdWords.push({
            text: word.text,
            form: word.form,
            irregular: word.irregular,
          });
        }
      } catch (error) {
        // Continue with other words if one fails
        console.warn(`Failed to process word "${wordText}":`, error);
      }
    }

    return createdWords;
  }

  private extractWords(text: string): string[] {
    // Enhanced word extraction - preserve apostrophes in contractions
    return text
      .toLowerCase()
      .replace(/[^\w\s']/g, '') // Keep apostrophes for contractions like 's
      .split(/\s+/)
      .filter((word) => word.length > 0);
  }
}
