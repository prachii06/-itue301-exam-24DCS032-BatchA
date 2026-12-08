import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { loginUser } from '../services/api';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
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
    <section className="page-container auth-page">
      <div className="card auth-card">
        <div className="auth-header">
          <span className="eyebrow">Portal Access</span>
          <h1>Welcome to MediSlot</h1>
          <p className="subtitle">Sign in to manage your clinic appointments</p>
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
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-full" disabled={submitting}>
            {submitting ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        {error && (
          <div className="alert-error" role="alert">
            {error}
          </div>
        )}

        <p className="subtitle" style={{ marginTop: '1.25rem', textAlign: 'center', fontSize: '0.9rem' }}>
          New patient?{' '}
          <Link to="/signup" style={{ color: 'var(--teal-deep)', fontWeight: 600 }}>
            Create an Account
          </Link>
        </p>
      </div>
    </section>
  );
}
