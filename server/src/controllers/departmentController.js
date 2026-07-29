import asyncHandler from '../utils/asyncHandler.js';
import ApiError from '../utils/apiError.js';
import ApiResponse from '../utils/apiResponse.js';
import Department from '../models/Department.js';
import Doctor from '../models/Doctor.js';
import { uploadFileToCloudOrLocal } from '../services/uploadService.js';

/**
 * @desc    Get all departments
 * @route   GET /api/v1/departments
 * @access  Public
 */
export const getDepartments = asyncHandler(async (req, res) => {
  const { status = 'active' } = req.query;
  const query = status === 'all' ? {} : { status };

  const departments = await Department.find(query)
    .populate('headDoctor', 'name specialization avatar')
    .sort({ name: 1 });

  return ApiResponse.send(res, 200, departments, 'Departments retrieved successfully');
});

/**
 * @desc    Get single department with doctors list
 * @route   GET /api/v1/departments/:id
 * @access  Public
 */
export const getDepartmentById = asyncHandler(async (req, res) => {
  const department = await Department.findById(req.params.id).populate(
    'headDoctor',
    'name specialization avatar'
  );

  if (!department) {
    throw new ApiError(404, 'Department not found');
  }

  // Get doctors under this department
  const doctors = await Doctor.find({ department: department._id, isActive: true })
    .select('-password')
    .sort({ rating: -1 });

  return ApiResponse.send(
    res,
    200,
    { department, doctors },
    'Department details and doctors list retrieved'
  );
});

/**
 * @desc    Create department (Admin)
 * @route   POST /api/v1/departments
 * @access  Private (Admin)
 */
export const createDepartment = asyncHandler(async (req, res) => {
  const existing = await Department.findOne({ name: req.body.name });
  if (existing) {
    throw new ApiError(400, 'Department with this name already exists');
  }

  let imageUrl;
  if (req.file) {
    imageUrl = await uploadFileToCloudOrLocal(req.file, 'mednova/departments');
  }

  const department = await Department.create({
    ...req.body,
    ...(imageUrl && { image: imageUrl }),
  });

  return ApiResponse.send(res, 201, department, 'Department created successfully');
});

/**
 * @desc    Update department
 * @route   PUT /api/v1/departments/:id
 * @access  Private (Admin)
 */
export const updateDepartment = asyncHandler(async (req, res) => {
  let department = await Department.findById(req.params.id);
  if (!department) {
    throw new ApiError(404, 'Department not found');
  }

  if (req.file) {
    const imageUrl = await uploadFileToCloudOrLocal(req.file, 'mednova/departments');
    req.body.image = imageUrl;
  }

  department = await Department.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  return ApiResponse.send(res, 200, department, 'Department updated successfully');
});

/**
 * @desc    Delete department
 * @route   DELETE /api/v1/departments/:id
 * @access  Private (Admin)
 */
export const deleteDepartment = asyncHandler(async (req, res) => {
  const department = await Department.findByIdAndDelete(req.params.id);
  if (!department) {
    throw new ApiError(404, 'Department not found');
  }

  return ApiResponse.send(res, 200, null, 'Department deleted successfully');
});
