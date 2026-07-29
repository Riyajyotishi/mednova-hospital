import Admin from '../models/Admin.js';
import Doctor from '../models/Doctor.js';
import Patient from '../models/Patient.js';

/**
 * Find user across Admin, Doctor, and Patient models by email
 */
export const findUserByEmailAcrossModels = async (email) => {
  let user = await Admin.findOne({ email }).select('+password');
  if (user) return { user, role: 'admin' };

  user = await Doctor.findOne({ email }).select('+password');
  if (user) return { user, role: 'doctor' };

  user = await Patient.findOne({ email }).select('+password');
  if (user) return { user, role: 'patient' };

  return { user: null, role: null };
};

/**
 * Find user by ID and Role
 */
export const findUserByIdAndRole = async (id, role) => {
  if (role === 'admin' || role === 'superadmin') {
    return await Admin.findById(id);
  }
  if (role === 'doctor') {
    return await Doctor.findById(id);
  }
  if (role === 'patient') {
    return await Patient.findById(id);
  }
  return null;
};
