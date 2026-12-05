import { NextFunction, Request, Response } from 'express';
import { z } from 'zod';
import { matakuliahService as service } from '../services/matakuliah.service';
import { idParam, matakuliah, updateMatakuliah } from '../validations/akademik.validation';
import { ErrorResponse } from '../models/error.response';

function idFrom(req: Request): number | null {
  const id = idParam.safeParse(req.params.id);
  return id.success ? id.data : null;
}

function badRequest(res: Response, error: z.ZodError) {
  return res.status(400).json({ error: z.prettifyError(error) } satisfies ErrorResponse);
}

export async function create(req: Request, res: Response, next: NextFunction) {
  const input = matakuliah.safeParse(req.body);
  if (!input.success) return badRequest(res, input.error);
  try {
    return res.status(201).json(await service.create(input.data));
  } catch (error) {
    return next(error);
  }
}

export async function list(_req: Request, res: Response, next: NextFunction) {
  try {
    res.json(await service.listWithMahasiswa());
  } catch (error) {
    next(error);
  }
}

export async function jadwal(req: Request, res: Response, next: NextFunction) {
  const id = idFrom(req);
  if (id === null) {
    return res.status(400).json({ error: 'id must be a positive integer' } satisfies ErrorResponse);
  }
  try {
    return res.json(await service.jadwal(id));
  } catch (error) {
    return next(error);
  }
}

export async function update(req: Request, res: Response, next: NextFunction) {
  const id = idFrom(req);
  if (id === null) {
    return res.status(400).json({ error: 'id must be a positive integer' } satisfies ErrorResponse);
  }
  const input = updateMatakuliah.safeParse(req.body);
  if (!input.success) return badRequest(res, input.error);
  try {
    return res.json(await service.update(id, input.data));
  } catch (error) {
    return next(error);
  }
}

export async function remove(req: Request, res: Response, next: NextFunction) {
  const id = idFrom(req);
  if (id === null) {
    return res.status(400).json({ error: 'id must be a positive integer' } satisfies ErrorResponse);
  }
  try {
    await service.remove(id);
    return res.status(204).end();
  } catch (error) {
    return next(error);
  }
}
