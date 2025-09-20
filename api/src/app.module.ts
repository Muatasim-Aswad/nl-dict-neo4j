import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { VerbModule } from './verbs/verb.module';
import { WordModule } from './words/word.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    VerbModule,
    WordModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
