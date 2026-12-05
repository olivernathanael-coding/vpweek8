import { prisma } from '../prisma';
import type { z } from 'zod';
import type { daftarKelas, mahasiswa, updateMahasiswa } from '../validations/akademik.validation';
import { HttpError } from '../middleware/http-error';

export const mahasiswaService = {
  list() {
    return prisma.mahasiswa.findMany({ orderBy: { id: 'asc' } });
  },
  create(data: z.infer<typeof mahasiswa>) {
    return prisma.mahasiswa.create({ data });
  },
  update(id: number, data: z.infer<typeof updateMahasiswa>) {
    return prisma.mahasiswa.update({ where: { id }, data });
  },
  remove(id: number) {
    return prisma.mahasiswa.delete({ where: { id } });
  },
  async daftarKelas(mahasiswaId: number, data: z.infer<typeof daftarKelas>) {
    const mhs = await prisma.mahasiswa.findUnique({ where: { id: mahasiswaId } });
    if (!mhs) throw new HttpError(404, 'Mahasiswa not found');
    const mk = await prisma.matakuliah.findUnique({ where: { id: data.matakuliahId } });
    if (!mk) throw new HttpError(404, 'Matakuliah not found');
    return prisma.kelas.create({
      data: {
        mahasiswaId,
        matakuliahId: data.matakuliahId,
        tanggalKelas: new Date(`${data.tanggalKelas}T00:00:00.000Z`),
        jamKelas: data.jamKelas,
      },
    });
  },
};
