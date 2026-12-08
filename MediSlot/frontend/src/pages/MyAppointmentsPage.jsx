import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AppointmentCard from '../components/AppointmentCard';
import { TEMP_APPOINTMENTS } from '../utils/tempData';

export default function MyAppointmentsPage() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState(TEMP_APPOINTMENTS);

  const handleCancel = (appointmentNo) => {
    setAppointments((prev) =>
      prev.map((appt) =>
        appt.appointmentNo === appointmentNo ? { ...appt, status: 'cancelled' } : appt
      )
    );
  };

  const activeCount = appointments.filter(
    (a) => a.status === 'booked' || a.status === 'checked-in' || a.status === 'in-consultation'
  ).length;

  return (
    <section className="page-container">
      <div className="dashboard-header">
        <div>
          <span className="eyebrow">Patient Portal</span>
          <h1>Welcome back, {user?.name || 'Patient'}</h1>
          <p className="subtitle">Manage your upcoming visits and consultation history</p>
        </div>
        <Link to="/book" className="btn btn-primary">
          + Book New Appointment
        </Link>
      </div>

      <div className="stats-strip">
        <div className="stat-card">
          <span className="stat-label">Active Appointments</span>
          <strong className="stat-value">{activeCount}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Total Visits</span>
          <strong className="stat-value">{appointments.length}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Next Available</span>
          <strong className="stat-value">Today, 09:00</strong>
        </div>
      </div>

      <div className="section-subhead">
        <h2>Your Appointments</h2>
      </div>

      {appointments.length === 0 ? (
        <div className="card empty-state">
          <p>No appointments found.</p>
          <Link to="/book" className="btn btn-primary btn-sm" style={{ marginTop: '1rem' }}>
            Book Your First Visit
          </Link>
        </div>
      ) : (
        <div className="appointments-grid">
          {appointments.map((appt) => (
            <AppointmentCard
              key={appt.appointmentNo}
              appointmentNo={appt.appointmentNo}
              doctorName={appt.doctorName}
              date={appt.date}
              timeSlot={appt.timeSlot}
              visitType={appt.visitType}
              status={appt.status}
              fee={appt.fee}
              onCancel={handleCancel}
            />
          ))}
        </div>
      )}
    </section>
  );
}
