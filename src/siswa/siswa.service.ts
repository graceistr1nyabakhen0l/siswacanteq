import { Injectable, NotFoundException } from '@nestjs/common';

export interface Siswa {
  nisn: string;
  nama: string;
  alamat: string;
  umur: number;
}

@Injectable()
export class SiswaService {
  private siswa: Siswa[] = [
    { nisn: '12345', nama: 'Cece', alamat: 'Jl. Sawojajar', umur: 16 },
  ];

  findAll() {
    return this.siswa;
  }

  find0ne(nisn: string) {
    const siswa = this.siswa.find((s) => s.nisn === nisn);
    if (!siswa) {
      throw new NotFoundException(`Siswa dengan NISN ${nisn} tidak ditemukan.`);
    }
    return siswa;
  }

  create(data: Siswa) {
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
