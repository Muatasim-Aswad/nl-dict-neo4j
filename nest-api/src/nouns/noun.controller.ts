import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBody } from '@nestjs/swagger';
import { CreateNounDto } from './dto/noun.dto';
import { NounService } from './noun.service';
import { sampleNouns } from '../data/sample-nouns';

@ApiTags('nouns')
@Controller('nouns')
export class NounController {
  constructor(private readonly nounService: NounService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new Dutch noun entry' })
  @ApiBody({ type: CreateNounDto })
  async createNoun(@Body() createNounDto: CreateNounDto): Promise<true> {
    return this.nounService.createNoun(createNounDto);
  }

  @Post('bulk')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create multiple Dutch noun entries' })
  @ApiBody({ type: [CreateNounDto] })
  async createMultipleNouns(
    @Body() createNounDtos: CreateNounDto[],
  ): Promise<true[]> {
    return this.nounService.createMultipleNouns(createNounDtos);
  }

  @Post('sample-data')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Load sample Dutch nouns for testing' })
  async loadSampleData(): Promise<{ message: string; count: number }> {
    const results = await this.nounService.createMultipleNouns(sampleNouns);
    return {
      message: 'Sample nouns loaded successfully',
      count: results.length,
    };
  }
}
