import { Prisma } from '@prisma/client';
import { ErrorRequestHandler } from 'express';
import { ErrorResponse } from '../models/error.response';
import { HttpError } from './http-error';

export const errorHandler: ErrorRequestHandler = function errorHandler(error, _req, res, _next) {
  if (error instanceof HttpError) {
    res.status(error.status).json({ error: error.message } satisfies ErrorResponse);
    return;
  }
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === 'P2025') {
      res.status(404).json({ error: 'Data not found' } satisfies ErrorResponse);
      return;
    }
    if (error.code === 'P2002') {
      res.status(409).json({ error: 'Data already exists (nim / kode / jadwal must be unique)' } satisfies ErrorResponse);
      return;
    }
    if (error.code === 'P2003') {
      res.status(400).json({ error: 'Invalid reference' } satisfies ErrorResponse);
      return;
    }
  }
  if (error instanceof SyntaxError && 'body' in error) {
    res.status(400).json({ error: 'Invalid JSON body' } satisfies ErrorResponse);
    return;
  }
  console.error(error);
  res.status(500).json({ error: 'Internal server error' } satisfies ErrorResponse);
};
