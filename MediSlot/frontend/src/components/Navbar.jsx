import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="brand-mark" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M12 5v14M5 12h14" strokeLinecap="round" />
            </svg>
          </span>
          <span>MediSlot</span>
        </Link>

        <nav className="navbar-links" aria-label="Main navigation">
          {!user && (
            <>
              <a href="/#specialties" className="nav-link">
                Specialties
              </a>
              <a href="/#how-it-works" className="nav-link">
                How It Works
              </a>
              <a href="/#doctors" className="nav-link">
                Doctors
              </a>
            </>
          )}

          {user && role === 'patient' && (
            <>
              <Link to="/book" className="nav-link">
                Book Appointment
              </Link>
              <Link to="/my-appointments" className="nav-link">
                My Appointments
              </Link>
            </>
          )}

          {user && role === 'doctor' && (
            <Link to="/doctor" className="nav-link">
              Doctor Panel
            </Link>
          )}
        </nav>

        <div className="navbar-actions">
          {!user ? (
            <>
              <Link to="/login" className="nav-link">
                Log in
              </Link>
              <Link to="/book" className="btn btn-primary btn-pill btn-sm">
                Book an Appointment →
              </Link>
            </>
          ) : (
            <div className="navbar-user">
              <span className="user-pill">
                {user.name} · {role}
              </span>
              <button type="button" className="btn btn-outline btn-pill btn-sm" onClick={handleLogout}>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
