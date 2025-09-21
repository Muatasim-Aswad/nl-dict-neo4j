import { Injectable, NotFoundException } from '@nestjs/common';
import {
  CreateSentenceType,
  SentenceResponseType,
  SentenceWithWordsType,
} from './dto/sentence.dto';
import { SentenceRepository } from './sentence.repository';
import { Sentence } from '../common/models';

@Injectable()
export class SentenceService {
  constructor(private sentenceRepository: SentenceRepository) {}

  async createSentence(
    createSentenceDto: CreateSentenceType,
  ): Promise<SentenceResponseType> {
    const sentence: Sentence = {
      text: createSentenceDto.text,
    };

    await this.sentenceRepository.insertSentence(sentence);

    return {
      text: sentence.text,
    };
  }

  async findSentence(text: string): Promise<SentenceResponseType> {
    const sentence = await this.sentenceRepository.findSentence(text);
    if (!sentence) {
      throw new NotFoundException(`Sentence "${text}" not found`);
    }
    return sentence;
  }

  async findSentenceWithWords(text: string): Promise<SentenceWithWordsType> {
    const sentence = await this.sentenceRepository.findSentenceWithWords(text);
    if (!sentence) {
      throw new NotFoundException(`Sentence "${text}" not found`);
    }
    return sentence;
  }

  async findSentences(
    limit: number = 50,
    offset: number = 0,
  ): Promise<SentenceResponseType[]> {
    return this.sentenceRepository.findSentences(limit, offset);
  }

  async findSentencesByWord(
    word: string,
    limit: number = 50,
    offset: number = 0,
  ): Promise<SentenceResponseType[]> {
    return this.sentenceRepository.findSentencesByWord(word, limit, offset);
  }
}
