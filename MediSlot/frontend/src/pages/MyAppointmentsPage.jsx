import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AppointmentCard from '../components/AppointmentCard';
import { cancelAppointment, getMyAppointments } from '../services/api';

const STATUS_OPTIONS = ['All', 'booked', 'checked-in', 'in-consultation', 'completed', 'cancelled'];
const VISIT_TYPE_OPTIONS = ['All', 'in-person', 'video'];

export default function MyAppointmentsPage() {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const [statusFilter, setStatusFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');

  useEffect(() => {
    let isMounted = true;

    async function fetchAppointments() {
      setLoading(true);
      setError('');
      try {
        const data = await getMyAppointments(token);
        if (isMounted) {
          const list = Array.isArray(data) ? data : data.appointments || [];
          setAppointments(list);
        }
      } catch (err) {
        if (err.status === 401) {
          logout();
          navigate('/');
          return;
        }
        if (isMounted) {
          setError('Unable to load your appointments. Please try again.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchAppointments();
    return () => {
      isMounted = false;
    };
  }, [token, logout, navigate]);

  const handleCancel = async (appointmentNo) => {
    const target = appointments.find((a) => a.appointmentNo === appointmentNo);
    const appointmentId = target?._id || target?.id;
    if (!appointmentId) return;

    setFeedback({ type: '', message: '' });
    try {
      const updated = await cancelAppointment(appointmentId, token);
      const updatedAppt = updated.appointment || updated;

      setAppointments((prev) =>
        prev.map((appt) =>
          (appt._id || appt.id) === appointmentId
            ? { ...appt, ...updatedAppt, status: updatedAppt.status || 'cancelled' }
            : appt
        )
      );
      setFeedback({
        type: 'success',
        message: `Appointment #${appointmentNo} has been cancelled.`,
      });
    } catch (err) {
      if (err.status === 401) {
        logout();
        navigate('/');
        return;
      }
      setFeedback({
        type: 'error',
        message: err.message || 'Failed to cancel appointment.',
      });
    }
  };

  const resetFilters = () => {
    setStatusFilter('All');
    setTypeFilter('All');
  };

  const filteredAppointments = appointments.filter(
    (a) =>
      (statusFilter === 'All' || a.status === statusFilter) &&
      (typeFilter === 'All' || a.visitType === typeFilter)
  );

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
          <span className="stat-label">Showing</span>
          <strong className="stat-value">{filteredAppointments.length}</strong>
        </div>
      </div>

      <div className="filter-bar">
        <div className="filter-group">
          <label htmlFor="status-filter">Status</label>
          <select
            id="status-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="type-filter">Visit Type</label>
          <select
            id="type-filter"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            {VISIT_TYPE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {(statusFilter !== 'All' || typeFilter !== 'All') && (
          <button type="button" className="btn btn-outline btn-sm" onClick={resetFilters}>
            Reset Filters
          </button>
        )}
      </div>

      {feedback.message && (
        <div
          className={feedback.type === 'error' ? 'alert-error' : 'alert-success'}
          role="status"
        >
          {feedback.message}
        </div>
      )}

      {loading ? (
        <div className="card loading-state">Loading your appointments...</div>
      ) : error ? (
        <div className="card alert-error" role="alert">
          {error}
        </div>
      ) : filteredAppointments.length === 0 ? (
        <div className="card empty-state">
          <p>No appointments match the selected filters.</p>
          {appointments.length === 0 ? (
            <Link to="/book" className="btn btn-primary btn-sm" style={{ marginTop: '1rem' }}>
              Book Your First Visit
            </Link>
          ) : (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              style={{ marginTop: '1rem' }}
              onClick={resetFilters}
            >
              Show All Appointments
            </button>
          )}
        </div>
      ) : (
        <div className="appointments-grid">
          {filteredAppointments.map((appt) => (
            <AppointmentCard
              key={appt._id || appt.id || appt.appointmentNo}
              appointmentNo={appt.appointmentNo}
              doctorName={appt.doctorName || appt.doctor?.name || 'Assigned Doctor'}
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
