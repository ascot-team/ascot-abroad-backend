import { Router } from 'express';
import { validate } from '../middleware/validate';
import { sessionsSchema } from '../schemas/sessionsSchema';
import { submitSession } from '../controllers/sessionsController';

const router = Router();

router.post('/sessions', validate(sessionsSchema), submitSession);

export default router;