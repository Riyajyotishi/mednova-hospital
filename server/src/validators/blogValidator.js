import { body } from 'express-validator';

export const blogValidator = [
  body('title').trim().notEmpty().withMessage('Blog title is required'),
  body('content').trim().notEmpty().withMessage('Blog content is required'),
];
