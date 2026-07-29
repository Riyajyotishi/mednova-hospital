import { body } from 'express-validator';

export const createAppointmentValidator = [
  body('doctor').notEmpty().withMessage('Doctor ID is required'),
  body('department').notEmpty().withMessage('Department ID is required'),
  body('appointmentDate').isISO8601().withMessage('Valid appointment date is required'),
  body('timeSlot').notEmpty().withMessage('Time slot is required'),
  body('reason').trim().notEmpty().withMessage('Reason for appointment is required'),
];

export const updateAppointmentStatusValidator = [
  body('status')
    .isIn(['pending', 'confirmed', 'completed', 'cancelled'])
    .withMessage('Invalid status value'),
];
