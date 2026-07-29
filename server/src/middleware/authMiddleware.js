import jwt from 'jsonwebtoken';
import ApiError from '../utils/apiError.js';
import asyncHandler from '../utils/asyncHandler.js';
import Admin from '../models/Admin.js';
import Doctor from '../models/Doctor.js';
import Patient from '../models/Patient.js';

/**
 * Protect routes: verify JWT token from Cookie or Authorization header
 */
export const protect = asyncHandler(async (req, res, next) => {
  let token;

  // 1. Check cookies for token
  if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  }
  // 2. Check Authorization header
  else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    throw new ApiError(401, 'Not authorized to access this route. Please login first.');
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'mednova_jwt_secret');

    // Find user by role and ID
    let user;
    if (decoded.role === 'admin' || decoded.role === 'superadmin') {
      user = await Admin.findById(decoded.id).select('-password');
    } else if (decoded.role === 'doctor') {
      user = await Doctor.findById(decoded.id).select('-password');
    } else if (decoded.role === 'patient') {
      user = await Patient.findById(decoded.id).select('-password');
    }

    if (!user) {
      throw new ApiError(401, 'User account no longer exists.');
    }

    if (user.isActive === false) {
      throw new ApiError(403, 'Account is deactivated. Please contact support.');
    }

    req.user = user;
    req.user.role = decoded.role;
    next();
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(401, 'Invalid or expired authentication token');
  }
});

/**
 * Role-Based Access Control Middleware
 */
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(new ApiError(401, 'User authentication required'));
    }

    if (!roles.includes(req.user.role)) {
      return next(
        new ApiError(
          403,
          `Role '${req.user.role}' is not authorized to perform this action`
        )
      );
    }
    next();
  };
};

/**
 * Optional Auth Middleware
 */
export const optionalAuth = asyncHandler(async (req, res, next) => {
  let token;

  if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  } else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'mednova_jwt_secret');
      let user;
      if (decoded.role === 'admin' || decoded.role === 'superadmin') {
        user = await Admin.findById(decoded.id).select('-password');
      } else if (decoded.role === 'doctor') {
        user = await Doctor.findById(decoded.id).select('-password');
      } else if (decoded.role === 'patient') {
        user = await Patient.findById(decoded.id).select('-password');
      }
      if (user && user.isActive !== false) {
        req.user = user;
        req.user.role = decoded.role;
      }
    } catch {
      // Ignore token errors for optional auth
    }
  }
  next();
});
