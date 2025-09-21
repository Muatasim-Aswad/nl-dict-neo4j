import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { VerbModule } from './verbs/verb.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    VerbModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
