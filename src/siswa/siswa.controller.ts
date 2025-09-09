import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { SiswaService } from './siswa.service';

@Controller('siswa')
export class siswaController {
  constructor(private readonly siswaService: SiswaService) {}

  @Get()
  findAll() {
    return this.siswaService.findAll();
  }

  @Get(':nisn')
  find0ne(@Param('nisn') nisn: string) {
    return this.siswaService.find0ne(nisn);
  }

  @Post()
  create(@Body() data: any) {
    return this.siswaService.create(data);
  }

  @Put(':nisn')
  update(@Param('nisn') nisn: string, @Body() data: any) {
    return this.siswaService.Update(nisn, data);
  }

  @Delete(':nisn')
  remove(@Param('nisn') nisn: string) {
    return this.siswaService.remove(nisn);
  }
}
