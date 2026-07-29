import express from 'express';
import {
  getAdmins,
  getAdminById,
  createAdmin,
  updateAdmin,
  deleteAdmin,
  getDashboardStats,
} from '../controllers/adminController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import validate from '../middleware/validateMiddleware.js';
import { createAdminValidator, updateAdminValidator } from '../validators/adminValidator.js';

const router = express.Router();

// Protect all admin routes
router.use(protect);
router.use(authorize('admin', 'superadmin'));

router.get('/dashboard-stats', getDashboardStats);

router
  .route('/')
  .get(getAdmins)
  .post(createAdminValidator, validate, createAdmin);

router
  .route('/:id')
  .get(getAdminById)
  .put(updateAdminValidator, validate, updateAdmin)
  .delete(deleteAdmin);

export default router;
