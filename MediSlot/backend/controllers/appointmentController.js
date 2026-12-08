const appointmentService = require('../services/appointmentService');

async function create(req, res, next) {
  try {
    const appointment = await appointmentService.createAppointment({
      patientId: req.user.id,
      doctorId: req.body.doctorId,
      date: req.body.date,
      timeSlot: req.body.timeSlot,
      visitType: req.body.visitType,
    });
    res.status(201).json({
      success: true,
      appointment,
    });
  } catch (err) {
    next(err);
  }
}

async function getMyAppointments(req, res, next) {
  try {
    const appointments = await appointmentService.getPatientAppointments(req.user.id);
    res.status(200).json({
      success: true,
      appointments,
    });
  } catch (err) {
    next(err);
  }
}

async function cancel(req, res, next) {
  try {
    const appointment = await appointmentService.cancelAppointment(req.params.id, req.user.id);
    res.status(200).json({
      success: true,
      appointment,
    });
  } catch (err) {
    next(err);
  }
}

async function updateStatus(req, res, next) {
  try {
    const appointment = await appointmentService.updateAppointmentStatus(
      req.params.id,
      req.body.status
    );
    res.status(200).json({
      success: true,
      appointment,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  create,
  getMyAppointments,
  cancel,
  updateStatus,
};
