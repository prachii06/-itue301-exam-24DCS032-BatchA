import { useAuth } from '../context/AuthContext';
import { TEMP_APPOINTMENTS } from '../utils/tempData';

export default function DoctorPanel() {
  const { user } = useAuth();
  const bookedCount = TEMP_APPOINTMENTS.filter((a) => a.status === 'booked').length;
  const inConsultationCount = TEMP_APPOINTMENTS.filter((a) => a.status === 'in-consultation').length;

  return (
    <section className="page-container">
      <div className="dashboard-header">
        <div>
          <span className="eyebrow">Clinician Workspace</span>
          <h1>Doctor Panel — {user?.name || 'Clinician'}</h1>
          <p className="subtitle">Today&apos;s schedule, patient queue, and consultation status</p>
        </div>
      </div>

      <div className="stats-strip">
        <div className="stat-card">
          <span className="stat-label">Today&apos;s Queue</span>
          <strong className="stat-value">{TEMP_APPOINTMENTS.length}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Waiting / Booked</span>
          <strong className="stat-value">{bookedCount}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">In Consultation</span>
          <strong className="stat-value">{inConsultationCount}</strong>
        </div>
      </div>

      <div className="card empty-state">
        <h2>Appointment Status Updates</h2>
        <p>
          Interactive status transition controls (check-in, in-consultation, completed) will appear
          here once connected to the backend API.
        </p>
      </div>
    </section>
  );
}
