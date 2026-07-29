import express from 'express';
import {
  getPatients,
  getPatientById,
  createPatient,
  updatePatient,
  deletePatient,
} from '../controllers/patientController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import upload from '../middleware/uploadMiddleware.js';
import validate from '../middleware/validateMiddleware.js';
import { createPatientValidator, updatePatientValidator } from '../validators/patientValidator.js';

const router = express.Router();

router.use(protect);

router
  .route('/')
  .get(authorize('admin', 'doctor'), getPatients)
  .post(
    authorize('admin'),
    upload.single('avatar'),
    createPatientValidator,
    validate,
    createPatient
  );

router
  .route('/:id')
  .get(authorize('admin', 'doctor', 'patient'), getPatientById)
  .put(
    authorize('admin', 'patient'),
    upload.single('avatar'),
    updatePatientValidator,
    validate,
    updatePatient
  )
  .delete(authorize('admin'), deletePatient);

export default router;
