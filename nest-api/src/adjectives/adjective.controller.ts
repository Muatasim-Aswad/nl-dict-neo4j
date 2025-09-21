import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBody } from '@nestjs/swagger';
import { CreateAdjectiveDto } from './dto/adjective.dto';
import { AdjectiveService } from './adjective.service';
import { sampleAdjectives } from '../data/sample-adjectives';

@ApiTags('adjectives')
@Controller('adjectives')
export class AdjectiveController {
  constructor(private readonly adjectiveService: AdjectiveService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new Dutch adjective entry' })
  @ApiBody({ type: CreateAdjectiveDto })
  async createAdjective(
    @Body() createAdjectiveDto: CreateAdjectiveDto,
  ): Promise<true> {
    return this.adjectiveService.createAdjective(createAdjectiveDto);
  }

  @Post('bulk')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create multiple Dutch adjective entries' })
  @ApiBody({ type: [CreateAdjectiveDto] })
  async createMultipleAdjectives(
    @Body() createAdjectiveDtos: CreateAdjectiveDto[],
  ): Promise<true[]> {
    return this.adjectiveService.createMultipleAdjectives(createAdjectiveDtos);
  }

  @Post('sample-data')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Load sample Dutch adjectives for testing' })
  async loadSampleData(): Promise<{ message: string; count: number }> {
    const results =
      await this.adjectiveService.createMultipleAdjectives(sampleAdjectives);
    return {
      message: 'Sample adjectives loaded successfully',
      count: results.length,
    };
  }
}
