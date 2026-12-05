import cors from 'cors';
import express, { Request, Response } from 'express';
import { errorHandler } from './middleware/error-handler';
import mahasiswaRoutes from './routes/mahasiswa.routes';
import matakuliahRoutes from './routes/matakuliah.routes';
import { ErrorResponse } from './models/error.response';

const app = express();

app.use(cors());
app.use(express.json());
app.get('/', function health(_req: Request, res: Response) {
  res.json({ message: 'API Akademik berjalan' });
});
app.use('/mahasiswa', mahasiswaRoutes);
app.use('/matakuliah', matakuliahRoutes);
app.use(function notFound(_req: Request, res: Response) {
  res.status(404).json({ error: 'Route not found' } satisfies ErrorResponse);
});

app.use(errorHandler);

export default app;
