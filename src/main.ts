import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,      // supprime les propriétés non déclarées dans le DTO
    forbidNonWhitelisted: false,
    transform: true,      // transforme les types (ex: id en number si utilisé)
  }));

  await app.listen(3000);
  console.log('Server started on http://localhost:3000');
}
bootstrap();
