import 'dotenv/config';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

function tanggal(s: string) {
  return new Date(`${s}T00:00:00.000Z`);
}

async function main() {
  await prisma.$executeRawUnsafe('TRUNCATE TABLE kelas, mahasiswa, matakuliah RESTART IDENTITY CASCADE');

  await prisma.matakuliah.createMany({
    data: [
      { nama: 'Visual Programming', kode: 'IMT01303301', namaDosen: 'Mychael Maoeretz Engel', imageUrl: 'https://picsum.photos/seed/vp/400/250' },
      { nama: 'Pemrograman Web', kode: 'IMT01303302', namaDosen: 'Budi Santoso', imageUrl: 'https://picsum.photos/seed/web/400/250' },
    ],
  });

  await prisma.mahasiswa.createMany({
    data: [
      { nama: 'Andi Pratama', nim: '00000000001' },
      { nama: 'Budi Hartono', nim: '00000000002' },
      { nama: 'Citra Lestari', nim: '00000000003' },
      { nama: 'Dewi Anggraini', nim: '00000000004' },
      { nama: 'Eko Wijaya', nim: '00000000005' },
    ],
  });

  const vp = [1, 2, 5];
  const web = [3, 4, 5];
  await prisma.kelas.createMany({
    data: [
      ...vp.flatMap((mahasiswaId) => [
        { matakuliahId: 1, mahasiswaId, tanggalKelas: tanggal('2026-12-08'), jamKelas: '08:00' },
        { matakuliahId: 1, mahasiswaId, tanggalKelas: tanggal('2026-12-15'), jamKelas: '08:00' },
      ]),
      ...web.flatMap((mahasiswaId) => [
        { matakuliahId: 2, mahasiswaId, tanggalKelas: tanggal('2026-12-09'), jamKelas: '10:00' },
        { matakuliahId: 2, mahasiswaId, tanggalKelas: tanggal('2026-12-16'), jamKelas: '10:00' },
      ]),
    ],
  });

  console.log('Seed selesai: 2 mata kuliah, 5 mahasiswa, 12 baris kelas');
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
