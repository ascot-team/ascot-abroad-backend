import { Router } from 'express';
import { validate } from '../middleware/validate';
import { demosSchema } from '../schemas/demosSchema';
import { submitDemo } from '../controllers/demosController';

const router = Router();

router.post('/demos', validate(demosSchema), submitDemo);

export default router;