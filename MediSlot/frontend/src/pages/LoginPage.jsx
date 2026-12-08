import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [name, setName] = useState('');
  const [selectedRole, setSelectedRole] = useState('patient');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const displayName = name.trim() || (selectedRole === 'doctor' ? 'Dr. Ananya Sharma' : 'Aarav Patel');

    login({
      user: { name: displayName },
      token: 'temp-frontend-token',
      role: selectedRole,
    });

    if (selectedRole === 'doctor') {
      navigate('/doctor');
    } else {
      navigate('/my-appointments');
    }
  };

  return (
    <section className="page-container auth-page">
      <div className="card auth-card">
        <div className="auth-header">
          <h1>Welcome to MediSlot</h1>
          <p className="subtitle">Sign in to manage your clinic appointments</p>
        </div>

        <form onSubmit={handleSubmit} className="form-stack">
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              placeholder={selectedRole === 'doctor' ? 'Dr. Ananya Sharma' : 'Aarav Patel'}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="role">Role</label>
            <select
              id="role"
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
            >
              <option value="patient">Patient</option>
              <option value="doctor">Doctor</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary btn-full">
            Continue as {selectedRole === 'doctor' ? 'Doctor' : 'Patient'}
          </button>
        </form>
      </div>
    </section>
  );
}

