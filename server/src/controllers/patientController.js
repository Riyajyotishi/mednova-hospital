import asyncHandler from '../utils/asyncHandler.js';
import ApiError from '../utils/apiError.js';
import ApiResponse from '../utils/apiResponse.js';
import Patient from '../models/Patient.js';
import { uploadFileToCloudOrLocal } from '../services/uploadService.js';

/**
 * @desc    Get all patients
 * @route   GET /api/v1/patients
 * @access  Private (Admin, Doctor)
 */
export const getPatients = asyncHandler(async (req, res) => {
  const { search, page = 1, limit = 20 } = req.query;

  const query = {};
  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
      { phone: { $regex: search, $options: 'i' } },
    ];
  }

  const skip = (parseInt(page) - 1) * parseInt(limit);
  const total = await Patient.countDocuments(query);

  const patients = await Patient.find(query)
    .select('-password')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(parseInt(limit));

  const meta = {
    total,
    page: parseInt(page),
    pages: Math.ceil(total / parseInt(limit)),
  };

  return ApiResponse.send(res, 200, patients, 'Patients list retrieved', meta);
});

/**
 * @desc    Get patient profile by ID
 * @route   GET /api/v1/patients/:id
 * @access  Private (Admin, Doctor, Patient self)
 */
export const getPatientById = asyncHandler(async (req, res) => {
  const patient = await Patient.findById(req.params.id).select('-password');
  if (!patient) {
    throw new ApiError(404, 'Patient not found');
  }

  return ApiResponse.send(res, 200, patient, 'Patient details retrieved');
});

/**
 * @desc    Create a patient record (Admin)
 * @route   POST /api/v1/patients
 * @access  Private (Admin)
 */
export const createPatient = asyncHandler(async (req, res) => {
  const existing = await Patient.findOne({ email: req.body.email });
  if (existing) {
    throw new ApiError(400, 'Patient email already exists');
  }

  let avatarUrl;
  if (req.file) {
    avatarUrl = await uploadFileToCloudOrLocal(req.file, 'mednova/patients');
  }

  const patient = await Patient.create({
    ...req.body,
    ...(avatarUrl && { avatar: avatarUrl }),
  });

  const result = patient.toObject();
  delete result.password;

  return ApiResponse.send(res, 201, result, 'Patient created successfully');
});

/**
 * @desc    Update patient profile
 * @route   PUT /api/v1/patients/:id
 * @access  Private (Admin or Patient self)
 */
export const updatePatient = asyncHandler(async (req, res) => {
  let patient = await Patient.findById(req.params.id);
  if (!patient) {
    throw new ApiError(404, 'Patient not found');
  }

  if (req.file) {
    const avatarUrl = await uploadFileToCloudOrLocal(req.file, 'mednova/patients');
    req.body.avatar = avatarUrl;
  }

  delete req.body.password;

  patient = await Patient.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  }).select('-password');

  return ApiResponse.send(res, 200, patient, 'Patient details updated');
});

/**
 * @desc    Delete patient
 * @route   DELETE /api/v1/patients/:id
 * @access  Private (Admin)
 */
export const deletePatient = asyncHandler(async (req, res) => {
  const patient = await Patient.findByIdAndDelete(req.params.id);
  if (!patient) {
    throw new ApiError(404, 'Patient not found');
  }
  return ApiResponse.send(res, 200, null, 'Patient deleted successfully');
});
