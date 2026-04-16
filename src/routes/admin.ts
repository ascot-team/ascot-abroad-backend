import { Router } from 'express';
import { requireAdmin } from '../middleware/auth';
import * as adminController from '../controllers/adminController';

const router = Router();

// Public route
router.post('/admin/login', adminController.login);

// Protected routes
router.get('/admin/counselling', requireAdmin, adminController.getCounselling);
router.get('/admin/sessions', requireAdmin, adminController.getSessions);
router.get('/admin/demos', requireAdmin, adminController.getDemos);

router.patch('/admin/counselling/:id', requireAdmin, adminController.updateCounselling);
router.patch('/admin/sessions/:id', requireAdmin, adminController.updateSession);
router.patch('/admin/demos/:id', requireAdmin, adminController.updateDemo);

export default router;