import { Controller, Get, Post, Put, Delete, Param, Body, UsePipes, ValidationPipe } from '@nestjs/common';
import { SiswaService } from './siswa.service';
import { CreateSiswaDto } from './dto/create-siswa.dto';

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
  @UsePipes(new ValidationPipe)
  create(@Body() CreateSiswaDto: CreateSiswaDto) {
    return this.siswaService.create(CreateSiswaDto);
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
