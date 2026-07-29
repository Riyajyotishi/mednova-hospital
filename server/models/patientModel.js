import mongoose from 'mongoose';

/**
 * Patient Model Schema Placeholder
 */
const patientSchema = new mongoose.Schema(
  {
    // Patient Schema definition placeholder
  },
  { timestamps: true }
);

const Patient = mongoose.model('Patient', patientSchema);
export default Patient;
