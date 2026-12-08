import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { createAppointment, getDoctors } from '../services/api';
import { ALLOWED_TIME_SLOTS } from '../utils/tempData';

export default function BookAppointmentPage() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [doctors, setDoctors] = useState([]);
  const [loadingDoctors, setLoadingDoctors] = useState(true);
  const [doctorsError, setDoctorsError] = useState('');

  const [doctorId, setDoctorId] = useState('');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState(ALLOWED_TIME_SLOTS[0]);
  const [visitType, setVisitType] = useState('in-person');

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [bookedAppointmentNo, setBookedAppointmentNo] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function fetchDoctors() {
      setLoadingDoctors(true);
      setDoctorsError('');
      try {
        const data = await getDoctors(token);
        const list = Array.isArray(data) ? data : data.doctors || [];
        if (isMounted) {
          setDoctors(list);
          if (list.length > 0) {
            setDoctorId(list[0]._id || list[0].id);
          }
        }
      } catch (err) {
        if (err.status === 401) {
          logout();
          navigate('/');
          return;
        }
        if (isMounted) {
          setDoctorsError('Unable to load doctors. Please try again later.');
        }
      } finally {
        if (isMounted) {
          setLoadingDoctors(false);
        }
      }
    }

    fetchDoctors();
    return () => {
      isMounted = false;
    };
  }, [token, logout, navigate]);

  const selectedDoctor = doctors.find((doc) => (doc._id || doc.id) === doctorId);
  const baseFee = selectedDoctor?.consultationFee || 0;
  const payableFee = visitType === 'video' ? Math.round(baseFee * 0.8) : baseFee;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setBookedAppointmentNo('');

    if (!doctorId || !date || !timeSlot || !visitType) {
      setSubmitError('Please complete all required fields.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await createAppointment(
        { doctorId, date, timeSlot, visitType },
        token
      );
      const created = response.appointment || response;
      setBookedAppointmentNo(created.appointmentNo || 'Confirmed');
    } catch (err) {
      if (err.status === 401) {
        logout();
        navigate('/');
        return;
      }
      setSubmitError(err.message || 'Unable to book appointment. Please try another slot.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page-container">
      <div className="page-header">
        <span className="eyebrow">Schedule Visit</span>
        <h1>Book an Appointment</h1>
        <p className="subtitle">Select a doctor, preferred slot, and visit type</p>
      </div>

      <div className="card form-card">
        {loadingDoctors ? (
          <div className="loading-state">Loading available doctors...</div>
        ) : doctorsError ? (
          <div className="alert-error" role="alert">
            {doctorsError}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="form-stack">
            <div className="form-group">
              <label htmlFor="doctor">Doctor</label>
              <select
                id="doctor"
                value={doctorId}
                onChange={(e) => setDoctorId(e.target.value)}
                required
              >
                {doctors.map((doc) => {
                  const id = doc._id || doc.id;
                  return (
                    <option key={id} value={id}>
                      {doc.name} — {doc.specialty} (₹{doc.consultationFee})
                    </option>
                  );
                })}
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
                  required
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

            <button type="submit" className="btn btn-primary btn-full" disabled={submitting}>
              {submitting ? 'Booking...' : 'Confirm Booking'}
            </button>
          </form>
        )}

        {submitError && (
          <div className="alert-error" role="alert">
            {submitError}
          </div>
        )}

        {bookedAppointmentNo && (
          <div className="alert-success" role="status">
            Appointment booked successfully! Your appointment number is{' '}
            <strong>#{bookedAppointmentNo}</strong>.
          </div>
        )}
      </div>
    </section>
  );
}
