const express = require('express');
const appointmentController = require('../controllers/appointmentController');
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');
const validateAppointment = require('../middleware/validateAppointment');

const router = express.Router();

router.post(
  '/',
  authGuard,
  authorize('patient'),
  validateAppointment,
  appointmentController.create
);

router.get('/my', authGuard, authorize('patient'), appointmentController.getMyAppointments);

router.patch('/:id/cancel', authGuard, authorize('patient'), appointmentController.cancel);

router.patch('/:id/status', authGuard, authorize('doctor'), appointmentController.updateStatus);

module.exports = router;

