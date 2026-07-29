import { body } from 'express-validator';

export const createDoctorValidator = [
  body('name').trim().notEmpty().withMessage('Doctor name is required'),
  body('email').trim().isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('phone').trim().notEmpty().withMessage('Phone number is required'),
  body('department').notEmpty().withMessage('Department ID is required'),
  body('specialization').trim().notEmpty().withMessage('Specialization is required'),
  body('qualification').trim().notEmpty().withMessage('Qualification is required'),
  body('experienceYears').isNumeric().withMessage('Experience years must be a number'),
  body('consultationFee').isNumeric().withMessage('Consultation fee must be a number'),
];

export const updateDoctorValidator = [
  body('name').optional().trim().notEmpty(),
  body('email').optional().trim().isEmail(),
  body('phone').optional().trim(),
  body('experienceYears').optional().isNumeric(),
  body('consultationFee').optional().isNumeric(),
];
