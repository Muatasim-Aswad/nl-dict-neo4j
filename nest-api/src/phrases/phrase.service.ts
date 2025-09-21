import { Injectable, NotFoundException } from '@nestjs/common';
import {
  CreatePhraseType,
  PhraseResponseType,
  PhraseWithWordsType,
} from './dto/phrase.dto';
import { PhraseRepository } from './phrase.repository';
import { Phrase } from '../common/models';

@Injectable()
export class PhraseService {
  constructor(private phraseRepository: PhraseRepository) {}

  async createPhrase(
    createPhraseDto: CreatePhraseType,
  ): Promise<PhraseResponseType> {
    const phrase: Phrase = {
      text: createPhraseDto.text,
    };

    await this.phraseRepository.insertPhrase(phrase);

    return {
      text: phrase.text,
    };
  }

  async findPhrase(text: string): Promise<PhraseResponseType> {
    const phrase = await this.phraseRepository.findPhrase(text);
    if (!phrase) {
      throw new NotFoundException(`Phrase "${text}" not found`);
    }
    return phrase;
  }

  async findPhraseWithWords(text: string): Promise<PhraseWithWordsType> {
    const phrase = await this.phraseRepository.findPhraseWithWords(text);
    if (!phrase) {
      throw new NotFoundException(`Phrase "${text}" not found`);
    }
    return phrase;
  }

  async findPhrases(
    limit: number = 50,
    offset: number = 0,
  ): Promise<PhraseResponseType[]> {
    return this.phraseRepository.findPhrases(limit, offset);
  }
}
