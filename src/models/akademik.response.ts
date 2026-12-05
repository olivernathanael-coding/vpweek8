import { Kelas } from '@prisma/client';

export function toDateString(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export interface KelasResponse {
  id: number;
  matakuliahId: number;
  mahasiswaId: number;
  tanggalKelas: string;
  jamKelas: string;
}

export function toKelasResponse(kelas: Kelas): KelasResponse {
  return {
    id: kelas.id,
    matakuliahId: kelas.matakuliahId,
    mahasiswaId: kelas.mahasiswaId,
    tanggalKelas: toDateString(kelas.tanggalKelas),
    jamKelas: kelas.jamKelas,
  };
}
