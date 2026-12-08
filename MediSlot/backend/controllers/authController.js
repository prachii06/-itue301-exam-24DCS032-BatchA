const authService = require('../services/authService');

async function register(req, res, next) {
  try {
    const user = await authService.registerPatient(req.body);
    res.status(201).json({
      success: true,
      message: 'Patient registered successfully',
      user,
    });
  } catch (err) {
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const result = await authService.loginUser(req.body);
    res.status(200).json({
      success: true,
      ...result,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  register,
  login,
};

