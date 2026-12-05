import { z } from 'zod';

function hasFields(input: object) {
  return Object.keys(input).length > 0;
}

export const idParam = z.coerce.number().int().positive();

export const mahasiswa = z.object({
  nama: z.string().trim().min(1),
  nim: z.string().trim().min(1),
}).strict();
export const updateMahasiswa = mahasiswa.partial().refine(hasFields, 'At least one field is required');

export const matakuliah = z.object({
  nama: z.string().trim().min(1),
  kode: z.string().trim().min(1),
  namaDosen: z.string().trim().min(1),
  imageUrl: z.string().trim().nullable().optional(),
}).strict();
export const updateMatakuliah = matakuliah.partial().refine(hasFields, 'At least one field is required');

const tanggalKelas = z.string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'tanggalKelas must be YYYY-MM-DD')
  .refine(function validDate(s) {
    const date = new Date(`${s}T00:00:00.000Z`);
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === s;
  }, 'tanggalKelas is not a valid date');
const jamKelas = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'jamKelas must be HH:mm (example 08:00)');

export const daftarKelas = z.object({
  matakuliahId: z.number().int().positive(),
  tanggalKelas,
  jamKelas,
}).strict();
