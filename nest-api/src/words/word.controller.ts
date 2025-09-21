import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiBody,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import {
  CreateWordDto,
  WordResponseDto,
  WordWithRelationshipsDto,
  ExtractWordsFromSentenceDto,
} from './dto/word.dto';
import { WordService } from './word.service';

@ApiTags('words')
@Controller('words')
export class WordController {
  constructor(private readonly wordService: WordService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new Dutch word entry' })
  @ApiBody({ type: CreateWordDto })
  async createWord(
    @Body() createWordDto: CreateWordDto,
  ): Promise<WordResponseDto> {
    return this.wordService.createWord(createWordDto);
  }

  @Post('bulk')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create multiple Dutch word entries' })
  @ApiBody({ type: [CreateWordDto] })
  async createMultipleWords(
    @Body() createWordDtos: CreateWordDto[],
  ): Promise<WordResponseDto[]> {
    return this.wordService.createMultipleWords(createWordDtos);
  }

  @Post('extract-from-sentence')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Extract words from a sentence and create them in the database',
    description:
      'Takes a sentence, breaks it down into individual words, and adds them to the database',
  })
  @ApiBody({ type: ExtractWordsFromSentenceDto })
  async extractWordsFromSentence(
    @Body() extractWordsDto: ExtractWordsFromSentenceDto,
  ): Promise<WordResponseDto[]> {
    return this.wordService.extractWordsFromSentence(extractWordsDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get multiple words with pagination' })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
    description: 'Number of words to return (default: 50)',
  })
  @ApiQuery({
    name: 'offset',
    required: false,
    type: Number,
    description: 'Number of words to skip (default: 0)',
  })
  async findWords(
    @Query('limit') limit?: number,
    @Query('offset') offset?: number,
  ): Promise<WordResponseDto[]> {
    return this.wordService.findWords(limit || 50, offset || 0);
  }

  @Get(':text')
  @ApiOperation({ summary: 'Get a specific word by text' })
  @ApiParam({ name: 'text', description: 'The word text to search for' })
  async findWord(@Param('text') text: string): Promise<WordResponseDto> {
    return this.wordService.findWord(text);
  }

  @Get(':text/relationships/first-degree')
  @ApiOperation({ summary: 'Get a word with its first degree related words' })
  @ApiParam({ name: 'text', description: 'The word text to search for' })
  async findWordWithFirstDegreeRelationships(
    @Param('text') text: string,
  ): Promise<WordWithRelationshipsDto> {
    return this.wordService.findWordWithFirstDegreeRelationships(text);
  }

  @Get(':text/relationships/second-degree')
  @ApiOperation({
    summary: 'Get a word with related words to the second degree',
  })
  @ApiParam({ name: 'text', description: 'The word text to search for' })
  async findWordWithSecondDegreeRelationships(
    @Param('text') text: string,
  ): Promise<WordWithRelationshipsDto> {
    return this.wordService.findWordWithSecondDegreeRelationships(text);
  }
}
