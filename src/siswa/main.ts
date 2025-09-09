import { NestFactory } from '@nestjs/core';
import { SiswaModule } from './siswa.module';

async function bootstrap() {
  const app = await NestFactory.create(SiswaModule);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();