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
  CreatePhraseDto,
  PhraseResponseDto,
  PhraseWithWordsDto,
} from './dto/phrase.dto';
import { PhraseService } from './phrase.service';

@ApiTags('phrases')
@Controller('phrases')
export class PhraseController {
  constructor(private readonly phraseService: PhraseService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new phrase and link it to words' })
  @ApiBody({ type: CreatePhraseDto })
  async createPhrase(
    @Body() createPhraseDto: CreatePhraseDto,
  ): Promise<PhraseResponseDto> {
    return this.phraseService.createPhrase(createPhraseDto);
  }

  @Get()
  @ApiOperation({ summary: 'Retrieve all phrases' })
  @ApiQuery({
    name: 'limit',
    required: false,
    description: 'Maximum number of phrases to return',
    example: 50,
  })
  @ApiQuery({
    name: 'offset',
    required: false,
    description: 'Number of phrases to skip',
    example: 0,
  })
  async getPhrases(
    @Query('limit') limit?: number,
    @Query('offset') offset?: number,
  ): Promise<PhraseResponseDto[]> {
    return this.phraseService.findPhrases(limit, offset);
  }

  @Get(':text')
  @ApiOperation({ summary: 'Get a specific phrase by text' })
  @ApiParam({
    name: 'text',
    description: 'The phrase text to search for',
    example: 'hello world',
  })
  async getPhrase(@Param('text') text: string): Promise<PhraseResponseDto> {
    return this.phraseService.findPhrase(text);
  }

  @Get(':text/words')
  @ApiOperation({ summary: 'Get a phrase with its constituent words' })
  @ApiParam({
    name: 'text',
    description: 'The phrase text to search for',
    example: 'hello world',
  })
  async getPhraseWithWords(
    @Param('text') text: string,
  ): Promise<PhraseWithWordsDto> {
    return this.phraseService.findPhraseWithWords(text);
  }
}
