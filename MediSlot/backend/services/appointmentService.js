const mongoose = require('mongoose');
const Doctor = require('../models/Doctor');
const Appointment = require('../models/Appointment');
const appointmentEvents = require('../events/appointmentEvents');
const { STATUS_TRANSITIONS } = require('../utils/constants');

function normalizeToMidnightUTC(dateStr) {
  return new Date(`${dateStr}T00:00:00.000Z`);
}

function generateAppointmentNo() {
  const randomDigits = Math.floor(100 + Math.random() * 900);
  return `MS${Date.now()}${randomDigits}`;
}

async function createAppointment({ patientId, doctorId, date, timeSlot, visitType }) {
  const doctor = await Doctor.findById(doctorId);
  if (!doctor) {
    const err = new Error('Doctor not found');
    err.statusCode = 400;
    throw err;
  }

  if (!doctor.isAvailable) {
    const err = new Error('Selected doctor is currently unavailable');
    err.statusCode = 400;
    throw err;
  }

  const normalizedDate = normalizeToMidnightUTC(date);

  const conflict = await Appointment.findOne({
    doctorId,
    date: normalizedDate,
    timeSlot,
    status: { $ne: 'cancelled' },
  });

  if (conflict) {
    const err = new Error('This time slot is already booked for the selected doctor');
    err.statusCode = 409;
    throw err;
  }

  // Server-side fee calculation; ignore any client-supplied fee
  const fee =
    visitType === 'video'
      ? Math.round(doctor.consultationFee * 0.8)
      : doctor.consultationFee;

  const appointment = await Appointment.create({
    appointmentNo: generateAppointmentNo(),
    patientId,
    doctorId,
    date: normalizedDate,
    timeSlot,
    visitType,
    fee,
    status: 'booked',
  });

  appointmentEvents.emit('appointment-booked', {
    appointmentNo: appointment.appointmentNo,
    doctorName: doctor.name,
    date,
    timeSlot,
  });

  return appointment;
}

async function getPatientAppointments(patientId) {
  return Appointment.find({ patientId })
    .sort({ date: -1 })
    .populate('doctorId', 'name specialization');
}

async function cancelAppointment(id, requesterId) {
  if (!mongoose.isValidObjectId(id)) {
    const err = new Error('Invalid appointment ID');
    err.statusCode = 400;
    throw err;
  }

  const appointment = await Appointment.findById(id);
  if (!appointment) {
    const err = new Error('Appointment not found');
    err.statusCode = 404;
    throw err;
  }

  if (appointment.patientId.toString() !== requesterId) {
    const err = new Error('Forbidden: you can only cancel your own appointments');
    err.statusCode = 403;
    throw err;
  }

  if (appointment.status !== 'booked') {
    const err = new Error('Only booked appointments can be cancelled');
    err.statusCode = 400;
    throw err;
  }

  appointment.status = 'cancelled';
  await appointment.save();
  return appointment;
}

async function updateAppointmentStatus(id, nextStatus) {
  if (!mongoose.isValidObjectId(id)) {
    const err = new Error('Invalid appointment ID');
    err.statusCode = 400;
    throw err;
  }

  const appointment = await Appointment.findById(id);
  if (!appointment) {
    const err = new Error('Appointment not found');
    err.statusCode = 404;
    throw err;
  }

  const expectedNext = STATUS_TRANSITIONS[appointment.status];
  if (!expectedNext || expectedNext !== nextStatus) {
    const err = new Error(
      `Invalid status transition from '${appointment.status}' to '${nextStatus}'`
    );
    err.statusCode = 400;
    throw err;
  }

  appointment.status = nextStatus;
  await appointment.save();
  return appointment;
}

module.exports = {
  createAppointment,
  getPatientAppointments,
  cancelAppointment,
  updateAppointmentStatus,
};
