const mongoose = require('mongoose');
const Doctor = require('../models/Doctor');

async function getAvailableDoctors() {
  return Doctor.find({ isAvailable: true }).select(
    'name specialization consultationFee isAvailable'
  );
}

async function toggleDoctorAvailability(id) {
  if (!mongoose.isValidObjectId(id)) {
    const err = new Error('Invalid doctor ID');
    err.statusCode = 400;
    throw err;
  }

  const doctor = await Doctor.findById(id);
  if (!doctor) {
    const err = new Error('Doctor not found');
    err.statusCode = 404;
    throw err;
  }

  doctor.isAvailable = !doctor.isAvailable;
  await doctor.save();

  return doctor;
}

module.exports = {
  getAvailableDoctors,
  toggleDoctorAvailability,
};
