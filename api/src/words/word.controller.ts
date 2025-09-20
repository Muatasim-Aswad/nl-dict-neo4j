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
  CreateNounDto,
  CreateAdjectiveDto,
  CreateAdverbDto,
  WordResponse,
  WordWithRelationshipsResponse,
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
  async createWord(@Body() createWordDto: CreateWordDto): Promise<true> {
    return this.wordService.createWord(createWordDto);
  }

  @Post('nouns')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new Dutch noun entry' })
  @ApiBody({ type: CreateNounDto })
  async createNoun(@Body() createNounDto: CreateNounDto): Promise<true> {
    return this.wordService.createNoun(createNounDto);
  }

  @Post('adjectives')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new Dutch adjective entry' })
  @ApiBody({ type: CreateAdjectiveDto })
  async createAdjective(
    @Body() createAdjectiveDto: CreateAdjectiveDto,
  ): Promise<true> {
    return this.wordService.createAdjective(createAdjectiveDto);
  }

  @Post('adverbs')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new Dutch adverb entry' })
  @ApiBody({ type: CreateAdverbDto })
  async createAdverb(@Body() createAdverbDto: CreateAdverbDto): Promise<true> {
    return this.wordService.createAdverb(createAdverbDto);
  }

  @Post('bulk')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create multiple Dutch word entries' })
  @ApiBody({ type: [CreateWordDto] })
  async createMultipleWords(
    @Body() createWordDtos: CreateWordDto[],
  ): Promise<true[]> {
    return this.wordService.createMultipleWords(createWordDtos);
  }

  @Get(':text')
  @ApiOperation({ summary: 'Get a Dutch word by text' })
  @ApiParam({ name: 'text', description: 'The text of the word to retrieve' })
  async getWord(@Param('text') text: string): Promise<WordResponse> {
    return this.wordService.getWord(text);
  }

  @Get(':text/relationships')
  @ApiOperation({
    summary: 'Get a Dutch word with its relationships',
    description:
      'Retrieve a word along with its related words. Use degree=1 for first-degree relationships, degree=2 for second-degree relationships.',
  })
  @ApiParam({ name: 'text', description: 'The text of the word to retrieve' })
  @ApiQuery({
    name: 'degree',
    description: 'Degree of relationships to fetch (1 or 2)',
    required: false,
    enum: ['1', '2'],
  })
  async getWordWithRelationships(
    @Param('text') text: string,
    @Query('degree') degree?: '1' | '2',
  ): Promise<WordWithRelationshipsResponse> {
    const relationshipDegree = degree === '2' ? 2 : 1;
    return this.wordService.getWordWithRelationships(text, relationshipDegree);
  }

  @Get('health/test-connection')
  @ApiOperation({ summary: 'Test database connection' })
  async testConnection(): Promise<{ message: string; timestamp: Date }> {
    return this.wordService.testConnection();
  }
}
