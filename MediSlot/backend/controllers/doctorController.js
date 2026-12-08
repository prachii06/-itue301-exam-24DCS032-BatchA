const doctorService = require('../services/doctorService');
const cacheService = require('../services/cacheService');

async function getDoctors(req, res, next) {
  try {
    const cached = cacheService.get(cacheService.DOCTORS_CACHE_KEY);
    if (cached) {
      res.set('X-Cache', 'HIT');
      return res.status(200).json({
        success: true,
        doctors: cached,
      });
    }

    const doctors = await doctorService.getAvailableDoctors();
    cacheService.set(cacheService.DOCTORS_CACHE_KEY, doctors, 60);
    res.set('X-Cache', 'MISS');

    return res.status(200).json({
      success: true,
      doctors,
    });
  } catch (err) {
    return next(err);
  }
}

async function toggleAvailability(req, res, next) {
  try {
    const doctor = await doctorService.toggleDoctorAvailability(req.params.id);
    cacheService.del(cacheService.DOCTORS_CACHE_KEY);
    return res.status(200).json({
      success: true,
      doctor,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getDoctors,
  toggleAvailability,
};
