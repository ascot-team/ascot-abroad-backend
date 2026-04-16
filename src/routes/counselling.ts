import { Router } from 'express';
import { validate } from '../middleware/validate';
import { counsellingSchema } from '../schemas/counsellingSchema';
import { submitCounselling } from '../controllers/counsellingController';

const router = Router();

router.post('/counselling', validate(counsellingSchema), submitCounselling);

export default router;