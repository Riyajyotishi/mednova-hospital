import mongoose from 'mongoose';

/**
 * Doctor Model Schema Placeholder
 */
const doctorSchema = new mongoose.Schema(
  {
    // Doctor Schema definition placeholder
  },
  { timestamps: true }
);

const Doctor = mongoose.model('Doctor', doctorSchema);
export default Doctor;
