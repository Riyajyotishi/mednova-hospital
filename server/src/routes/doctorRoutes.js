import express from 'express';
import {
  getDoctors,
  getDoctorById,
  createDoctor,
  updateDoctor,
  deleteDoctor,
  getFeaturedDoctors,
} from '../controllers/doctorController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import upload from '../middleware/uploadMiddleware.js';
import validate from '../middleware/validateMiddleware.js';
import { createDoctorValidator, updateDoctorValidator } from '../validators/doctorValidator.js';

const router = express.Router();

// Public routes
router.get('/', getDoctors);
router.get('/featured', getFeaturedDoctors);
router.get('/:id', getDoctorById);

// Protected routes
router.post(
  '/',
  protect,
  authorize('admin'),
  upload.single('avatar'),
  createDoctorValidator,
  validate,
  createDoctor
);

router.put(
  '/:id',
  protect,
  authorize('admin', 'doctor'),
  upload.single('avatar'),
  updateDoctorValidator,
  validate,
  updateDoctor
);

router.delete('/:id', protect, authorize('admin'), deleteDoctor);

export default router;
