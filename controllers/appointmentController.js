const Appointment = require('../models/Appointment');

// 1. Book a New Appointment
exports.bookAppointment = async (req, res) => {
  try {
    const { patientName, doctorName, date, timeSlot } = req.body;

    if (!patientName || !doctorName || !date || !timeSlot) {
      return res.status(400).json({ message: 'Please provide all appointment details' });
    }

    const newAppointment = new Appointment({
      patientName,
      doctorName,
      date,
      timeSlot
    });

    await newAppointment.save();

    res.status(201).json({
      message: 'Appointment booked successfully!',
      appointment: newAppointment
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// 2. Get All Appointments
exports.getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find().sort({ createdAt: -1 });
    res.status(200).json({ count: appointments.length, appointments });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// 3. Cancel / Delete Appointment
exports.cancelAppointment = async (req, res) => {
  try {
    const deleted = await Appointment.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Appointment not found' });
    }
    res.status(200).json({ message: 'Appointment cancelled successfully!' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
