import { useState } from 'react';
import { TEMP_DOCTORS, ALLOWED_TIME_SLOTS } from '../utils/tempData';

export default function BookAppointmentPage() {
  const [doctorId, setDoctorId] = useState(TEMP_DOCTORS[0].id);
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState(ALLOWED_TIME_SLOTS[0]);
  const [visitType, setVisitType] = useState('in-person');
  const [confirmation, setConfirmation] = useState(null);

  const selectedDoctor = TEMP_DOCTORS.find((doc) => doc.id === doctorId) || TEMP_DOCTORS[0];
  const payableFee =
    visitType === 'video'
      ? Math.round(selectedDoctor.consultationFee * 0.8)
      : selectedDoctor.consultationFee;

  const handleSubmit = (e) => {
    e.preventDefault();
    setConfirmation({
      doctorName: selectedDoctor.name,
      date,
      timeSlot,
      visitType,
      fee: payableFee,
    });
  };

  return (
    <section className="page-container">
      <div className="page-header">
        <h1>Book an Appointment</h1>
        <p className="subtitle">Select a doctor, preferred slot, and visit type</p>
      </div>

      <div className="card form-card">
        <form onSubmit={handleSubmit} className="form-stack">
          <div className="form-group">
            <label htmlFor="doctor">Doctor</label>
            <select
              id="doctor"
              value={doctorId}
              onChange={(e) => setDoctorId(e.target.value)}
            >
              {TEMP_DOCTORS.map((doc) => (
                <option key={doc.id} value={doc.id}>
                  {doc.name} — {doc.specialty} (₹{doc.consultationFee})
                </option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="date">Date</label>
              <input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="timeSlot">Time Slot</label>
              <select
                id="timeSlot"
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
              >
                {ALLOWED_TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Visit Type</label>
            <div className="radio-group">
              <label className="radio-option">
                <input
                  type="radio"
                  name="visitType"
                  value="in-person"
                  checked={visitType === 'in-person'}
                  onChange={(e) => setVisitType(e.target.value)}
                />
                In-Person (100% fee)
              </label>
              <label className="radio-option">
                <input
                  type="radio"
                  name="visitType"
                  value="video"
                  checked={visitType === 'video'}
                  onChange={(e) => setVisitType(e.target.value)}
                />
                Video Consultation (80% fee)
              </label>
            </div>
          </div>

          <div className="fee-summary">
            <span>Payable Fee</span>
            <strong>₹{payableFee}</strong>
          </div>

          <button type="submit" className="btn btn-primary btn-full">
            Confirm Booking
          </button>
        </form>

        {confirmation && (
          <div className="alert-success" role="status">
            Appointment previewed for <strong>{confirmation.doctorName}</strong> on{' '}
            <strong>{confirmation.date}</strong> at <strong>{confirmation.timeSlot}</strong> (
            {confirmation.visitType}, ₹{confirmation.fee}).
          </div>
        )}
      </div>
    </section>
  );
}

