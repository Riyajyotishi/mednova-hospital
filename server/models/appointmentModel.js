import mongoose from 'mongoose';

/**
 * Appointment Model Schema Placeholder
 */
const appointmentSchema = new mongoose.Schema(
  {
    // Appointment Schema definition placeholder
  },
  { timestamps: true }
);

const Appointment = mongoose.model('Appointment', appointmentSchema);
export default Appointment;
