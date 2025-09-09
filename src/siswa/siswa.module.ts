import { Module } from '@nestjs/common';
import { siswaController } from './siswa.controller';
import { SiswaService } from './siswa.service';

@Module({ 
  controllers:[siswaController],
  providers: [SiswaService]
})
export class SiswaModule {}
