import type { Mahasiswa } from '@prisma/client';
import { prisma } from '../prisma';
import type { z } from 'zod';
import type { matakuliah, updateMatakuliah } from '../validations/akademik.validation';
import { HttpError } from '../middleware/http-error';
import { toDateString } from '../models/akademik.response';

export const matakuliahService = {
  create(data: z.infer<typeof matakuliah>) {
    return prisma.matakuliah.create({ data });
  },
  async listWithMahasiswa() {
    const rows = await prisma.matakuliah.findMany({
      orderBy: { id: 'asc' },
      include: { kelas: { orderBy: { mahasiswaId: 'asc' }, select: { mahasiswa: true } } },
    });
    return rows.map(function withUniqueMahasiswa({ kelas, ...mk }) {
      const unik = new Map<number, Mahasiswa>();
      for (const k of kelas) unik.set(k.mahasiswa.id, k.mahasiswa);
      return { ...mk, mahasiswa: [...unik.values()] };
    });
  },
  async jadwal(id: number) {
    const mk = await prisma.matakuliah.findUnique({ where: { id }, select: { id: true, nama: true, kode: true } });
    if (!mk) throw new HttpError(404, 'Matakuliah not found');
    const rows = await prisma.kelas.groupBy({
      by: ['tanggalKelas', 'jamKelas'],
      where: { matakuliahId: id },
      _count: { _all: true },
      orderBy: [{ tanggalKelas: 'asc' }, { jamKelas: 'asc' }],
    });
    return {
      matakuliah: mk,
      jadwal: rows.map(function toJadwal(r) {
        return { tanggalKelas: toDateString(r.tanggalKelas), jamKelas: r.jamKelas, jumlahMahasiswa: r._count._all };
      }),
    };
  },
  update(id: number, data: z.infer<typeof updateMatakuliah>) {
    return prisma.matakuliah.update({ where: { id }, data });
  },
  remove(id: number) {
    return prisma.matakuliah.delete({ where: { id } });
  },
};
