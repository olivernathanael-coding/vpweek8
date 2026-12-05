import { Router } from 'express';
import * as controller from '../controllers/mahasiswa.controller';

const router = Router();
router.get('/', controller.list);
router.post('/', controller.create);
router.put('/:id', controller.update);
router.patch('/:id', controller.update);
router.delete('/:id', controller.remove);
router.post('/:id/matakuliah', controller.daftarMatakuliah);

export default router;
