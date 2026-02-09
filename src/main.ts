import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import morgan from 'morgan';
import { CORS } from './contants';
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(morgan('dev'));
  const configService = app.get(ConfigService);
  
  app.enableCors(CORS);
  app.setGlobalPrefix('v1/api');
  await app.listen(configService.get('PORT') ?? 3000);
}
bootstrap();
  