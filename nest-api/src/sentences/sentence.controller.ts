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
  CreateSentenceDto,
  SentenceResponseDto,
  SentenceWithWordsDto,
} from './dto/sentence.dto';
import { SentenceService } from './sentence.service';

@ApiTags('sentences')
@Controller('sentences')
export class SentenceController {
  constructor(private readonly sentenceService: SentenceService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new sentence and link it to words' })
  @ApiBody({ type: CreateSentenceDto })
  async createSentence(
    @Body() createSentenceDto: CreateSentenceDto,
  ): Promise<SentenceResponseDto> {
    return this.sentenceService.createSentence(createSentenceDto);
  }

  @Get()
  @ApiOperation({ summary: 'Retrieve all sentences' })
  @ApiQuery({
    name: 'limit',
    required: false,
    description: 'Maximum number of sentences to return',
    example: 50,
  })
  @ApiQuery({
    name: 'offset',
    required: false,
    description: 'Number of sentences to skip',
    example: 0,
  })
  async getSentences(
    @Query('limit') limit?: number,
    @Query('offset') offset?: number,
  ): Promise<SentenceResponseDto[]> {
    return this.sentenceService.findSentences(limit, offset);
  }

  @Get('by-word/:word')
  @ApiOperation({
    summary: 'Get all sentences that contain examples of a specific word',
  })
  @ApiParam({
    name: 'word',
    description: 'The word to search for in sentences',
    example: 'hello',
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    description: 'Maximum number of sentences to return',
    example: 50,
  })
  @ApiQuery({
    name: 'offset',
    required: false,
    description: 'Number of sentences to skip',
    example: 0,
  })
  async getSentencesByWord(
    @Param('word') word: string,
    @Query('limit') limit?: number,
    @Query('offset') offset?: number,
  ): Promise<SentenceResponseDto[]> {
    return this.sentenceService.findSentencesByWord(word, limit, offset);
  }

  @Get(':text')
  @ApiOperation({ summary: 'Get a specific sentence by text' })
  @ApiParam({
    name: 'text',
    description: 'The sentence text to search for',
    example: 'hello world example',
  })
  async getSentence(@Param('text') text: string): Promise<SentenceResponseDto> {
    return this.sentenceService.findSentence(text);
  }

  @Get(':text/words')
  @ApiOperation({ summary: 'Get a sentence with its constituent words' })
  @ApiParam({
    name: 'text',
    description: 'The sentence text to search for',
    example: 'hello world example',
  })
  async getSentenceWithWords(
    @Param('text') text: string,
  ): Promise<SentenceWithWordsDto> {
    return this.sentenceService.findSentenceWithWords(text);
  }
}
