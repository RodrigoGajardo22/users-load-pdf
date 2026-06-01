import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import morgan from 'morgan';
import { join } from 'path';
import { existsSync, mkdirSync } from 'fs';
import { CORS } from './contants';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.use(morgan('dev'));

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const estudiosPdfPath = join(process.cwd(), 'EstudiosPdf');
  if (!existsSync(estudiosPdfPath)) {
    mkdirSync(estudiosPdfPath, { recursive: true });
  }
  app.useStaticAssets(estudiosPdfPath, { prefix: '/estudios-pdf' });

  const configService = app.get(ConfigService);

  app.enableCors(CORS);
  app.setGlobalPrefix('v1/api');
  await app.listen(configService.get('PORT') ?? 3000);
}

bootstrap();
bootstrap();
