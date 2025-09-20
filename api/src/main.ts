import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ZodValidationPipe } from 'nestjs-zod';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable global validation with Zod
  app.useGlobalPipes(new ZodValidationPipe());

  // Enable CORS for frontend development
  // app.enableCors();

  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle('Dutch Dictionary API')
    .setDescription('API for managing Dutch language dictionary entries')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  const port = process.env.PORT ?? 3000;
  await app.listen(port);

  console.log(`🚀 Application is running on: http://localhost:${port}`);
  console.log(`📚 Swagger API documentation: http://localhost:${port}/api`);
}

void bootstrap();
