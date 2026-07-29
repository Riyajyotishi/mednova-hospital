import express from 'express';
import {
  createAppointment,
  getAppointments,
  getAppointmentById,
  updateAppointmentStatus,
  updateAppointment,
  deleteAppointment,
} from '../controllers/appointmentController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import validate from '../middleware/validateMiddleware.js';
import {
  createAppointmentValidator,
  updateAppointmentStatusValidator,
} from '../validators/appointmentValidator.js';

const router = express.Router();

router.use(protect);

router
  .route('/')
  .get(getAppointments)
  .post(
    authorize('patient', 'admin'),
    createAppointmentValidator,
    validate,
    createAppointment
  );

router.patch(
  '/:id/status',
  authorize('admin', 'doctor'),
  updateAppointmentStatusValidator,
  validate,
  updateAppointmentStatus
);

router
  .route('/:id')
  .get(getAppointmentById)
  .put(authorize('admin', 'patient'), updateAppointment)
  .delete(authorize('admin', 'patient'), deleteAppointment);

export default router;
