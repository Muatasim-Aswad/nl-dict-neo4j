import {
  Controller,
  Post,
  Get,
  Body,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBody } from '@nestjs/swagger';
import { CreateVerbDto } from './dto/verb.dto';
import { VerbService } from './verb.service';
import { sampleVerbs } from '../data/sample-verbs';

@ApiTags('verbs')
@Controller('verbs')
export class VerbController {
  constructor(private readonly verbService: VerbService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new Dutch verb entry' })
  @ApiBody({ type: CreateVerbDto })
  async createVerb(@Body() createVerbDto: CreateVerbDto): Promise<true> {
    return this.verbService.createVerb(createVerbDto);
  }

  @Post('bulk')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create multiple Dutch verb entries' })
  @ApiBody({ type: [CreateVerbDto] })
  async createMultipleVerbs(
    @Body() createVerbDtos: CreateVerbDto[],
  ): Promise<true[]> {
    return this.verbService.createMultipleVerbs(createVerbDtos);
  }

  @Post('sample-data')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Load sample Dutch verbs for testing' })
  async loadSampleData(): Promise<{ message: string; count: number }> {
    const results = await this.verbService.createMultipleVerbs(sampleVerbs);
    return {
      message: 'Sample verbs loaded successfully',
      count: results.length,
    };
  }

  @Get('health/test-connection')
  @ApiOperation({ summary: 'Test database connection' })
  async testConnection(): Promise<{ message: string; timestamp: Date }> {
    return this.verbService.testConnection();
  }
}
