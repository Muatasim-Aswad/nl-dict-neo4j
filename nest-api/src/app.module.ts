import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { VerbModule } from './verbs/verb.module';
import { NounModule } from './nouns/noun.module';
import { AdjectiveModule } from './adjectives/adjective.module';
import { AdverbModule } from './adverbs/adverb.module';
import { WordModule } from './words/word.module';
import { PhraseModule } from './phrases/phrase.module';
import { SentenceModule } from './sentences/sentence.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    VerbModule,
    NounModule,
    AdjectiveModule,
    AdverbModule,
    WordModule,
    PhraseModule,
    SentenceModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
