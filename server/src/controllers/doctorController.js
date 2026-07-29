import asyncHandler from '../utils/asyncHandler.js';
import ApiError from '../utils/apiError.js';
import ApiResponse from '../utils/apiResponse.js';
import Doctor from '../models/Doctor.js';
import { uploadFileToCloudOrLocal } from '../services/uploadService.js';

/**
 * @desc    Get all doctors (supports filtering, search, pagination)
 * @route   GET /api/v1/doctors
 * @access  Public
 */
export const getDoctors = asyncHandler(async (req, res) => {
  const { department, search, isFeatured, page = 1, limit = 20 } = req.query;

  const query = { isActive: true };

  if (department) {
    query.department = department;
  }

  if (isFeatured) {
    query.isFeatured = isFeatured === 'true';
  }

  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { specialization: { $regex: search, $options: 'i' } },
    ];
  }

  const skip = (parseInt(page) - 1) * parseInt(limit);
  const total = await Doctor.countDocuments(query);

  const doctors = await Doctor.find(query)
    .populate('department', 'name slug icon')
    .select('-password')
    .sort({ rating: -1, createdAt: -1 })
    .skip(skip)
    .limit(parseInt(limit));

  const meta = {
    total,
    page: parseInt(page),
    pages: Math.ceil(total / parseInt(limit)),
  };

  return ApiResponse.send(res, 200, doctors, 'Doctors retrieved successfully', meta);
});

/**
 * @desc    Get featured doctors for homepage
 * @route   GET /api/v1/doctors/featured
 * @access  Public
 */
export const getFeaturedDoctors = asyncHandler(async (req, res) => {
  const doctors = await Doctor.find({ isFeatured: true, isActive: true })
    .populate('department', 'name slug icon')
    .select('-password')
    .sort({ rating: -1 })
    .limit(6);

  return ApiResponse.send(res, 200, doctors, 'Featured doctors retrieved');
});

/**
 * @desc    Get doctor by ID
 * @route   GET /api/v1/doctors/:id
 * @access  Public
 */
export const getDoctorById = asyncHandler(async (req, res) => {
  const doctor = await Doctor.findById(req.params.id)
    .populate('department', 'name slug description icon image')
    .select('-password');

  if (!doctor) {
    throw new ApiError(404, 'Doctor not found');
  }

  return ApiResponse.send(res, 200, doctor, 'Doctor details retrieved');
});

/**
 * @desc    Create doctor (Admin only)
 * @route   POST /api/v1/doctors
 * @access  Private (Admin)
 */
export const createDoctor = asyncHandler(async (req, res) => {
  const existingDoctor = await Doctor.findOne({ email: req.body.email });
  if (existingDoctor) {
    throw new ApiError(400, 'Doctor with this email already exists');
  }

  let avatarUrl;
  if (req.file) {
    avatarUrl = await uploadFileToCloudOrLocal(req.file, 'mednova/doctors');
  }

  const doctorData = {
    ...req.body,
    ...(avatarUrl && { avatar: avatarUrl }),
  };

  const doctor = await Doctor.create(doctorData);
  const result = doctor.toObject();
  delete result.password;

  return ApiResponse.send(res, 201, result, 'Doctor created successfully');
});

/**
 * @desc    Update doctor
 * @route   PUT /api/v1/doctors/:id
 * @access  Private (Admin or Doctor self)
 */
export const updateDoctor = asyncHandler(async (req, res) => {
  let doctor = await Doctor.findById(req.params.id);
  if (!doctor) {
    throw new ApiError(404, 'Doctor not found');
  }

  if (req.file) {
    const avatarUrl = await uploadFileToCloudOrLocal(req.file, 'mednova/doctors');
    req.body.avatar = avatarUrl;
  }

  // Prevent updating password through this route
  delete req.body.password;

  doctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  }).select('-password');

  return ApiResponse.send(res, 200, doctor, 'Doctor updated successfully');
});

/**
 * @desc    Delete doctor
 * @route   DELETE /api/v1/doctors/:id
 * @access  Private (Admin)
 */
export const deleteDoctor = asyncHandler(async (req, res) => {
  const doctor = await Doctor.findByIdAndDelete(req.params.id);
  if (!doctor) {
    throw new ApiError(404, 'Doctor not found');
  }

  return ApiResponse.send(res, 200, null, 'Doctor deleted successfully');
});
