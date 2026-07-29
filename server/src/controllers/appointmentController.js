import asyncHandler from '../utils/asyncHandler.js';
import ApiError from '../utils/apiError.js';
import ApiResponse from '../utils/apiResponse.js';
import Appointment from '../models/Appointment.js';
import Doctor from '../models/Doctor.js';
import Patient from '../models/Patient.js';
import Department from '../models/Department.js';
import { sendAppointmentEmail } from '../services/emailService.js';

/**
 * @desc    Create a new appointment
 * @route   POST /api/v1/appointments
 * @access  Private (Patient, Admin)
 */
export const createAppointment = asyncHandler(async (req, res) => {
  const { doctor: doctorId, department: departmentId, appointmentDate, timeSlot, reason, notes, patientId } = req.body;

  // Determine patient ID from auth user or request body if Admin
  const targetPatientId = req.user.role === 'admin' ? (patientId || req.user._id) : req.user._id;

  const [patient, doctor, department] = await Promise.all([
    Patient.findById(targetPatientId),
    Doctor.findById(doctorId),
    Department.findById(departmentId),
  ]);

  if (!patient) throw new ApiError(404, 'Patient record not found');
  if (!doctor) throw new ApiError(404, 'Doctor not found');
  if (!department) throw new ApiError(404, 'Department not found');

  const appointment = await Appointment.create({
    patient: patient._id,
    doctor: doctor._id,
    department: department._id,
    appointmentDate,
    timeSlot,
    reason,
    notes,
    paymentAmount: doctor.consultationFee || 100,
    status: 'pending',
    paymentStatus: 'pending',
  });

  // Populate references for return response
  const populatedAppointment = await Appointment.findById(appointment._id)
    .populate('patient', 'name email phone avatar')
    .populate('doctor', 'name specialization consultationFee avatar')
    .populate('department', 'name icon');

  // Trigger non-blocking email notification
  sendAppointmentEmail(populatedAppointment, patient, doctor);

  return ApiResponse.send(res, 201, populatedAppointment, 'Appointment scheduled successfully');
});

/**
 * @desc    Get appointments based on role (Admin: all, Doctor: assigned, Patient: own)
 * @route   GET /api/v1/appointments
 * @access  Private
 */
export const getAppointments = asyncHandler(async (req, res) => {
  const { status, page = 1, limit = 20 } = req.query;
  const { _id, role } = req.user;

  const query = {};

  if (role === 'patient') {
    query.patient = _id;
  } else if (role === 'doctor') {
    query.doctor = _id;
  }

  if (status) {
    query.status = status;
  }

  const skip = (parseInt(page) - 1) * parseInt(limit);
  const total = await Appointment.countDocuments(query);

  const appointments = await Appointment.find(query)
    .populate('patient', 'name email phone bloodGroup avatar')
    .populate('doctor', 'name specialization consultationFee avatar')
    .populate('department', 'name icon')
    .sort({ appointmentDate: -1, createdAt: -1 })
    .skip(skip)
    .limit(parseInt(limit));

  const meta = {
    total,
    page: parseInt(page),
    pages: Math.ceil(total / parseInt(limit)),
  };

  return ApiResponse.send(res, 200, appointments, 'Appointments list retrieved', meta);
});

/**
 * @desc    Get appointment by ID
 * @route   GET /api/v1/appointments/:id
 * @access  Private
 */
export const getAppointmentById = asyncHandler(async (req, res) => {
  const appointment = await Appointment.findById(req.params.id)
    .populate('patient', 'name email phone dateOfBirth bloodGroup address medicalHistory avatar')
    .populate('doctor', 'name specialization qualification consultationFee avatar')
    .populate('department', 'name description icon');

  if (!appointment) {
    throw new ApiError(404, 'Appointment not found');
  }

  // Access check
  if (
    req.user.role === 'patient' &&
    appointment.patient._id.toString() !== req.user._id.toString()
  ) {
    throw new ApiError(403, 'Not authorized to view this appointment');
  }

  if (
    req.user.role === 'doctor' &&
    appointment.doctor._id.toString() !== req.user._id.toString()
  ) {
    throw new ApiError(403, 'Not authorized to view this appointment');
  }

  return ApiResponse.send(res, 200, appointment, 'Appointment details retrieved');
});

/**
 * @desc    Update appointment status
 * @route   PATCH /api/v1/appointments/:id/status
 * @access  Private (Admin, Doctor)
 */
export const updateAppointmentStatus = asyncHandler(async (req, res) => {
  const { status, paymentStatus } = req.body;

  const appointment = await Appointment.findById(req.params.id);
  if (!appointment) {
    throw new ApiError(404, 'Appointment not found');
  }

  if (status) appointment.status = status;
  if (paymentStatus) appointment.paymentStatus = paymentStatus;

  await appointment.save();

  const updated = await Appointment.findById(appointment._id)
    .populate('patient', 'name email phone')
    .populate('doctor', 'name specialization');

  return ApiResponse.send(res, 200, updated, 'Appointment status updated');
});

/**
 * @desc    Update appointment details
 * @route   PUT /api/v1/appointments/:id
 * @access  Private (Admin, Patient self)
 */
export const updateAppointment = asyncHandler(async (req, res) => {
  let appointment = await Appointment.findById(req.params.id);
  if (!appointment) {
    throw new ApiError(404, 'Appointment not found');
  }

  appointment = await Appointment.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  })
    .populate('patient', 'name email')
    .populate('doctor', 'name specialization');

  return ApiResponse.send(res, 200, appointment, 'Appointment updated');
});

/**
 * @desc    Cancel or delete appointment
 * @route   DELETE /api/v1/appointments/:id
 * @access  Private (Admin, Patient self)
 */
export const deleteAppointment = asyncHandler(async (req, res) => {
  const appointment = await Appointment.findById(req.params.id);
  if (!appointment) {
    throw new ApiError(404, 'Appointment not found');
  }

  await Appointment.findByIdAndDelete(req.params.id);
  return ApiResponse.send(res, 200, null, 'Appointment cancelled/deleted successfully');
});
