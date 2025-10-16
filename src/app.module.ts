import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SiswaModule } from './siswa/siswa.module';
import { PrismaService } from './prisma/prisma.service';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    SiswaModule,
    PrismaModule,
    UsersModule],
  controllers: [AppController, ],
  providers: [AppService, PrismaService, ],
})
export class AppModule {}
