const appointmentEvents = require('../events/appointmentEvents');

appointmentEvents.on('appointment-booked', (payload) => {
  try {
    const startTs = new Date().toISOString();
    console.log(
      `[REMINDER] start | ${startTs} | #${payload.appointmentNo} | ${payload.doctorName} | ${payload.date} ${payload.timeSlot}`
    );

    setTimeout(() => {
      try {
        const doneTs = new Date().toISOString();
        console.log(
          `[REMINDER] done  | ${doneTs} | #${payload.appointmentNo} | SMS reminder sent`
        );
      } catch (innerErr) {
        console.error('[REMINDER] error in async callback:', innerErr.message);
      }
    }, 2000);
  } catch (err) {
    console.error('[REMINDER] listener error:', err.message);
  }
});

