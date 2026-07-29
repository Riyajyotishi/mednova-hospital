import asyncHandler from '../utils/asyncHandler.js';
import ApiError from '../utils/apiError.js';
import ApiResponse from '../utils/apiResponse.js';
import { sendTokenResponse } from '../utils/generateToken.js';
import { findUserByEmailAcrossModels, findUserByIdAndRole } from '../services/authService.js';
import Patient from '../models/Patient.js';
import Admin from '../models/Admin.js';
import Doctor from '../models/Doctor.js';
import { sendWelcomeEmail } from '../services/emailService.js';

/**
 * @desc    Register a new Patient
 * @route   POST /api/v1/auth/register
 * @access  Public
 */
export const register = asyncHandler(async (req, res) => {
  const { name, email, password, phone, gender, dateOfBirth } = req.body;

  // Check if user exists across any role collection
  const { user: existingUser } = await findUserByEmailAcrossModels(email);
  if (existingUser) {
    throw new ApiError(400, 'User with this email already exists');
  }

  // Create new patient
  const patient = await Patient.create({
    name,
    email,
    password,
    phone,
    gender,
    dateOfBirth,
    role: 'patient',
  });

  // Trigger non-blocking welcome email
  sendWelcomeEmail(patient);

  return sendTokenResponse(patient, 201, res, 'Patient registered successfully');
});

/**
 * @desc    Login user (Patient, Doctor, Admin)
 * @route   POST /api/v1/auth/login
 * @access  Public
 */
export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, 'Please provide email and password');
  }

  const { user, role } = await findUserByEmailAcrossModels(email);

  if (!user) {
    throw new ApiError(401, 'Invalid email or password credentials');
  }

  // Check password
  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new ApiError(401, 'Invalid email or password credentials');
  }

  if (user.isActive === false) {
    throw new ApiError(403, 'Account is deactivated. Please contact support.');
  }

  return sendTokenResponse(user, 200, res, `${role.toUpperCase()} logged in successfully`);
});

/**
 * @desc    Logout user & clear cookie
 * @route   POST /api/v1/auth/logout
 * @access  Private
 */
export const logout = asyncHandler(async (req, res) => {
  res.cookie('token', 'none', {
    expires: new Date(Date.now() + 10 * 1000),
    httpOnly: true,
  });

  return ApiResponse.send(res, 200, null, 'Logged out successfully');
});

/**
 * @desc    Get currently logged-in user profile
 * @route   GET /api/v1/auth/me
 * @access  Private
 */
export const getMe = asyncHandler(async (req, res) => {
  return ApiResponse.send(res, 200, req.user, 'Current user profile fetched');
});

/**
 * @desc    Update current user profile
 * @route   PUT /api/v1/auth/update-profile
 * @access  Private
 */
export const updateProfile = asyncHandler(async (req, res) => {
  const { role, _id } = req.user;
  const updates = { ...req.body };

  // Don't allow password or role changes through this endpoint
  delete updates.password;
  delete updates.role;

  let updatedUser;
  if (role === 'admin' || role === 'superadmin') {
    updatedUser = await Admin.findByIdAndUpdate(_id, updates, { new: true, runValidators: true });
  } else if (role === 'doctor') {
    updatedUser = await Doctor.findByIdAndUpdate(_id, updates, { new: true, runValidators: true });
  } else {
    updatedUser = await Patient.findByIdAndUpdate(_id, updates, { new: true, runValidators: true });
  }

  return ApiResponse.send(res, 200, updatedUser, 'Profile updated successfully');
});

/**
 * @desc    Update password for logged-in user
 * @route   PUT /api/v1/auth/update-password
 * @access  Private
 */
export const updatePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const { _id, role } = req.user;

  // Re-query user with password included
  let user;
  if (role === 'admin' || role === 'superadmin') user = await Admin.findById(_id).select('+password');
  else if (role === 'doctor') user = await Doctor.findById(_id).select('+password');
  else user = await Patient.findById(_id).select('+password');

  const isMatch = await user.comparePassword(currentPassword);
  if (!isMatch) {
    throw new ApiError(401, 'Current password is incorrect');
  }

  user.password = newPassword;
  await user.save();

  return sendTokenResponse(user, 200, res, 'Password updated successfully');
});
