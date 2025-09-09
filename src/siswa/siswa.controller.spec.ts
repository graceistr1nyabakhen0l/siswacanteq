import { Test, TestingModule } from '@nestjs/testing';
import { siswaController } from './siswa.controller';
import { SiswaService } from './siswa.service';

describe('SiswaController', () => {
  let controller: siswaController;
  let service: SiswaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [siswaController],
      providers: [SiswaService],
    }).compile();

    controller = module.get<siswaController>(siswaController);
    service = module.get<SiswaService>(SiswaService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  // Contoh pengujian untuk metode findAll()
  it('should return an array of students', () => {
    const result = [
      { nisn: '12345', nama: 'Cece', alamat: 'Jl. Sawojajar', umur: 16 },
    ];
    // Mocking service
    jest.spyOn(service, 'findAll').mockReturnValue(result);
    expect(controller.findAll()).toEqual(result);
  });
});