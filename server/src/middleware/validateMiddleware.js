import { validationResult } from 'express-validator';
import ApiError from '../utils/apiError.js';

/**
 * Middleware to check express-validator validation errors
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const errorMessages = errors.array().map((err) => `${err.path}: ${err.msg}`);
    return next(new ApiError(400, 'Validation Error', errorMessages));
  }
  next();
};

export default validate;
