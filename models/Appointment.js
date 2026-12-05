const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  patientName: { type: String, required: true, trim: true },
  doctorName: { type: String, required: true, trim: true },
  date: { type: String, required: true },
  timeSlot: { type: String, required: true },
  status: { type: String, default: 'Booked' }
}, { timestamps: true });

module.exports = mongoose.model('Appointment', appointmentSchema);
