import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { loginUser } from '../services/api';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const successMessage = location.state?.message || '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const data = await loginUser({ email, password });
      login({
        user: data.user,
        token: data.token,
        role: data.user.role,
      });

      if (data.user.role === 'doctor') {
        navigate('/doctor');
      } else {
        navigate('/my-appointments');
      }
    } catch (err) {
      setError(err.message || 'Invalid email or password');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page-container auth-shell">
      <div className="auth-split">
        <aside className="auth-aside">
          <span className="auth-aside-eyebrow">MediSlot Clinic Portal</span>
          <h2>Care, Without the Wait.</h2>
          <p>
            Sign in to book specialist consultations, manage upcoming visits, or review today&apos;s
            patient queue.
          </p>
          <ul className="auth-highlights">
            <li>Focused 30-minute appointment slots</li>
            <li>20% savings on video consultations</li>
            <li>Real-time appointment status tracking</li>
          </ul>
        </aside>

        <div className="auth-form-panel">
          <div className="auth-header">
            <span className="eyebrow">Welcome Back</span>
            <h1>Sign In</h1>
            <p className="subtitle">Enter your credentials to access your portal</p>
          </div>

          {successMessage && (
            <div className="alert-success" role="status" style={{ marginBottom: '1rem', marginTop: 0 }}>
              {successMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="form-stack">
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="password-field">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={submitting}>
              {submitting ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          {error && (
            <div className="alert-error" role="alert">
              {error}
            </div>
          )}

          <p className="auth-switch">
            New patient? <Link to="/signup">Create an Account</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
