import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateSiswaDto } from './dto/create-siswa.dto';

export interface Siswa {
  nisn: string;
  nama: string;
  alamat: string;
  umur: number;
}

@Injectable()
export class SiswaService {
  private readonly siswa: CreateSiswaDto[] = [];
  create(createSiswaDto: CreateSiswaDto) {
    this.siswa.push(createSiswaDto)
    return 'This action adds a new siswa';
  }

  findAll(): CreateSiswaDto[] {
    return this.siswa
    // return `This action returns all siswa`;
  }

  find0ne(nisn: string) {
    return this.siswa.find((siswa) => siswa.nisn === nisn);
    // return `This action returns a #${nisn} siswa`;
  }

  Create(data: Siswa) {
    this.siswa.push(data);
    return data;
  }

  Update(nisn: string, data: Partial<Siswa>) {
    const index = this.siswa.findIndex((s) => s.nisn === nisn);
    if (index === -1) {
      throw new NotFoundException(`Siswa dengan NISN ${nisn} tidak ditemukan.`);
    }
    this.siswa[index] = { ...this.siswa[index], ...data };
    return this.siswa[index];
  }

  remove(nisn: string) {
    const index = this.siswa.findIndex((s) => s.nisn === nisn);
    if (index === -1) {
      throw new NotFoundException(`Siswa dengan NISN ${nisn} tidak ditemukan.`);
    }
    const removed = this.siswa.splice(index, 1);
    return removed[0];
  }
}
