import express from 'express';
import {
  getDepartments,
  getDepartmentById,
  createDepartment,
  updateDepartment,
  deleteDepartment,
} from '../controllers/departmentController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import upload from '../middleware/uploadMiddleware.js';
import validate from '../middleware/validateMiddleware.js';
import { departmentValidator } from '../validators/departmentValidator.js';

const router = express.Router();

router.get('/', getDepartments);
router.get('/:id', getDepartmentById);

router.post(
  '/',
  protect,
  authorize('admin'),
  upload.single('image'),
  departmentValidator,
  validate,
  createDepartment
);

router.put(
  '/:id',
  protect,
  authorize('admin'),
  upload.single('image'),
  updateDepartment
);

router.delete('/:id', protect, authorize('admin'), deleteDepartment);

export default router;
