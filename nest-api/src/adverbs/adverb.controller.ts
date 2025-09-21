import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBody } from '@nestjs/swagger';
import { CreateAdverbDto } from './dto/adverb.dto';
import { AdverbService } from './adverb.service';
import { sampleAdverbs } from '../data/sample-adverbs';

@ApiTags('adverbs')
@Controller('adverbs')
export class AdverbController {
  constructor(private readonly adverbService: AdverbService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new Dutch adverb entry' })
  @ApiBody({ type: CreateAdverbDto })
  async createAdverb(@Body() createAdverbDto: CreateAdverbDto): Promise<true> {
    return this.adverbService.createAdverb(createAdverbDto);
  }

  @Post('bulk')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create multiple Dutch adverb entries' })
  @ApiBody({ type: [CreateAdverbDto] })
  async createMultipleAdverbs(
    @Body() createAdverbDtos: CreateAdverbDto[],
  ): Promise<true[]> {
    return this.adverbService.createMultipleAdverbs(createAdverbDtos);
  }

  @Post('sample-data')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Load sample Dutch adverbs for testing' })
  async loadSampleData(): Promise<{ message: string; count: number }> {
    const results =
      await this.adverbService.createMultipleAdverbs(sampleAdverbs);
    return {
      message: 'Sample adverbs loaded successfully',
      count: results.length,
    };
  }
}
