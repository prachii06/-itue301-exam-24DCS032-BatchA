import { Link } from 'react-router-dom';
import { TEMP_DOCTORS } from '../utils/tempData';
import heroClinic from '../assets/hero-clinic.png';

const SPECIALTIES = [
  {
    title: 'General Medicine',
    description: 'Comprehensive primary care, preventive screenings, and chronic condition management.',
  },
  {
    title: 'Cardiology',
    description: 'Heart health evaluations, ECG diagnostics, and personalized cardiovascular care.',
  },
  {
    title: 'Dermatology',
    description: 'Clinical skin, hair, and nail treatments with both in-person and video follow-ups.',
  },
  {
    title: 'Orthopedics',
    description: 'Joint, spine, and sports injury consultations focused on lasting mobility.',
  },
];

const STEPS = [
  {
    step: '01',
    title: 'Choose Your Specialist',
    description: 'Browse verified clinicians by specialty, consultation fee, and availability.',
  },
  {
    step: '02',
    title: 'Pick a Slot & Visit Type',
    description: 'Select an exact 30-minute window for an in-clinic visit or a 20% discounted video consult.',
  },
  {
    step: '03',
    title: 'Arrive or Join Seamlessly',
    description: 'Track your live queue status from booked to checked-in without waiting room uncertainty.',
  },
];

const BENEFITS = [
  {
    title: 'Zero Waiting Room Guesswork',
    description: 'Real-time appointment statuses keep you informed before you even step into the clinic.',
  },
  {
    title: 'Transparent Consultation Fees',
    description: 'See exact payable fees upfront—with automatic 20% savings on video consultations.',
  },
  {
    title: 'Seamless Care Continuity',
    description: 'Manage upcoming visits, reschedule or cancel in one click, and review past consultations.',
  },
];

export default function LandingPage() {
  return (
    <div className="landing">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="hero-eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              MediSlot Clinic Platform
            </span>
            <h1 className="hero-title">
              Care, <span className="hero-title-accent">Without</span> the Wait.
            </h1>
            <p className="hero-subtitle">
              Book verified specialists in seconds, choose between in-clinic or video
              consultations, and track your visit in real time.
            </p>
            <div className="hero-actions">
              <Link to="/book" className="btn btn-primary btn-pill btn-lg">
                Book an Appointment →
              </Link>
              <Link to="/login" className="btn btn-outline btn-pill btn-lg">
                Sign In to Portal
              </Link>
            </div>
            <div className="hero-metrics">
              <div>
                <strong>15+</strong>
                <span>Specialists</span>
              </div>
              <div>
                <strong>30 min</strong>
                <span>Focused Slots</span>
              </div>
              <div>
                <strong>20% off</strong>
                <span>Video Visits</span>
              </div>
            </div>
          </div>

          <div className="hero-media">
            <img
              src={heroClinic}
              alt="Doctor consulting with a patient in a calm, sunlit MediSlot clinic room"
              className="hero-image"
            />

            <div className="hero-float-card hero-float-top">
              <span className="float-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 21s-7-4.35-9.5-8.5C.5 9.2 2.4 5 6.2 5c2.1 0 3.7 1.1 4.8 2.6C12.1 6.1 13.7 5 15.8 5 19.6 5 21.5 9.2 19.5 12.5 17 16.65 12 21 12 21z" />
                </svg>
              </span>
              <div>
                <strong>Compassionate Care</strong>
                <span>Every Step of the Way</span>
              </div>
            </div>

            <div className="hero-float-card hero-float-bottom">
              <span className="float-label">Next Available Slot</span>
              <strong>Dr. Ananya Sharma</strong>
              <span className="float-meta">General Physician · 09:00 AM</span>
              <Link to="/book" className="btn btn-primary btn-pill btn-sm" style={{ marginTop: '0.5rem' }}>
                Confirm Slot →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Specialties */}
      <section id="specialties" className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Clinical Excellence</span>
            <h2>Featured Medical Specialties</h2>
            <p className="subtitle">
              Thoughtful, evidence-based care across core outpatient departments.
            </p>
          </div>
          <div className="grid-4">
            {SPECIALTIES.map((item) => (
              <article key={item.title} className="editorial-card">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How MediSlot Works */}
      <section id="how-it-works" className="section section-tinted">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Simple Process</span>
            <h2>How MediSlot Works</h2>
          </div>
          <div className="grid-3">
            {STEPS.map((item) => (
              <article key={item.step} className="step-card">
                <span className="step-number">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Doctors */}
      <section id="doctors" className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Our Clinicians</span>
            <h2>Featured Doctors</h2>
            <p className="subtitle">
              Experienced physicians committed to unhurried, attentive consultations.
            </p>
          </div>
          <div className="grid-4">
            {TEMP_DOCTORS.map((doc) => (
              <article key={doc.id} className="doctor-feature-card">
                <div className="doctor-avatar" aria-hidden="true">
                  {doc.name.split(' ').slice(1).map((n) => n[0]).join('')}
                </div>
                <h3>{doc.name}</h3>
                <p className="doctor-specialty">{doc.specialty}</p>
                <div className="doctor-fee-row">
                  <span>In-person: ₹{doc.consultationFee}</span>
                  <span>Video: ₹{Math.round(doc.consultationFee * 0.8)}</span>
                </div>
                <Link to="/book" className="btn btn-outline btn-sm btn-full">
                  Book Slot
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section section-tinted">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Why MediSlot</span>
            <h2>Designed Around Patient Time</h2>
          </div>
          <div className="grid-3">
            {BENEFITS.map((item) => (
              <article key={item.title} className="editorial-card">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Strong CTA */}
      <section className="cta-banner">
        <div className="container cta-inner">
          <div>
            <h2>Ready for calmer clinic visits?</h2>
            <p>Reserve your preferred specialist and time slot in under a minute.</p>
          </div>
          <Link to="/book" className="btn btn-coral btn-lg">
            Book Your Appointment
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <span className="footer-brand">MediSlot</span>
            <p className="footer-tagline">Care, Without the Wait.</p>
          </div>
          <div className="footer-links">
            <a href="#specialties">Specialties</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#doctors">Doctors</a>
            <Link to="/login">Portal Login</Link>
          </div>
          <p className="footer-copy">© {new Date().getFullYear()} MediSlot Clinic Systems.</p>
        </div>
      </footer>
    </div>
  );
}

