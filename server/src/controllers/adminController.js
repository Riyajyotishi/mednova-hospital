import asyncHandler from '../utils/asyncHandler.js';
import ApiError from '../utils/apiError.js';
import ApiResponse from '../utils/apiResponse.js';
import Admin from '../models/Admin.js';
import Doctor from '../models/Doctor.js';
import Patient from '../models/Patient.js';
import Department from '../models/Department.js';
import Appointment from '../models/Appointment.js';
import Blog from '../models/Blog.js';

/**
 * @desc    Get all admins
 * @route   GET /api/v1/admins
 * @access  Private (Admin)
 */
export const getAdmins = asyncHandler(async (req, res) => {
  const admins = await Admin.find().select('-password');
  return ApiResponse.send(res, 200, admins, 'Admins retrieved successfully');
});

/**
 * @desc    Get single admin by ID
 * @route   GET /api/v1/admins/:id
 * @access  Private (Admin)
 */
export const getAdminById = asyncHandler(async (req, res) => {
  const admin = await Admin.findById(req.params.id).select('-password');
  if (!admin) {
    throw new ApiError(404, 'Admin not found');
  }
  return ApiResponse.send(res, 200, admin, 'Admin details retrieved');
});

/**
 * @desc    Create a new admin
 * @route   POST /api/v1/admins
 * @access  Private (Admin)
 */
export const createAdmin = asyncHandler(async (req, res) => {
  const { name, email, password, phone, permissions } = req.body;

  const existing = await Admin.findOne({ email });
  if (existing) {
    throw new ApiError(400, 'Admin email already exists');
  }

  const admin = await Admin.create({
    name,
    email,
    password,
    phone,
    permissions,
  });

  const adminData = admin.toObject();
  delete adminData.password;

  return ApiResponse.send(res, 201, adminData, 'Admin created successfully');
});

/**
 * @desc    Update admin
 * @route   PUT /api/v1/admins/:id
 * @access  Private (Admin)
 */
export const updateAdmin = asyncHandler(async (req, res) => {
  const admin = await Admin.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  }).select('-password');

  if (!admin) {
    throw new ApiError(404, 'Admin not found');
  }

  return ApiResponse.send(res, 200, admin, 'Admin updated successfully');
});

/**
 * @desc    Delete admin
 * @route   DELETE /api/v1/admins/:id
 * @access  Private (Admin)
 */
export const deleteAdmin = asyncHandler(async (req, res) => {
  const admin = await Admin.findByIdAndDelete(req.params.id);
  if (!admin) {
    throw new ApiError(404, 'Admin not found');
  }
  return ApiResponse.send(res, 200, null, 'Admin deleted successfully');
});

/**
 * @desc    Get Admin Dashboard Aggregated Statistics
 * @route   GET /api/v1/admins/dashboard-stats
 * @access  Private (Admin)
 */
export const getDashboardStats = asyncHandler(async (req, res) => {
  const [
    totalPatients,
    totalDoctors,
    totalDepartments,
    totalAppointments,
    totalBlogs,
    pendingAppointments,
    completedAppointments,
    recentAppointments,
    revenueData,
  ] = await Promise.all([
    Patient.countDocuments(),
    Doctor.countDocuments(),
    Department.countDocuments(),
    Appointment.countDocuments(),
    Blog.countDocuments(),
    Appointment.countDocuments({ status: 'pending' }),
    Appointment.countDocuments({ status: 'completed' }),
    Appointment.find()
      .populate('patient', 'name email avatar')
      .populate('doctor', 'name specialization avatar')
      .sort({ createdAt: -1 })
      .limit(5),
    Appointment.aggregate([
      { $match: { paymentStatus: 'paid' } },
      { $group: { _id: null, totalRevenue: { $sum: '$paymentAmount' } } },
    ]),
  ]);

  const stats = {
    totalPatients,
    totalDoctors,
    totalDepartments,
    totalAppointments,
    totalBlogs,
    pendingAppointments,
    completedAppointments,
    totalRevenue: revenueData[0]?.totalRevenue || 0,
    recentAppointments,
  };

  return ApiResponse.send(res, 200, stats, 'Dashboard statistics retrieved');
});
