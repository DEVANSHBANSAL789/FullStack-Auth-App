import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerUser, loginUser, setAuthData } from '../services/authService';


const UserIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

const LockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);

const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);

const CalendarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const AlertIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
  </svg>
);

const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

const AvatarSVG = () => (
  <svg viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="26" cy="20" r="10" fill="#374151"/>
    <path d="M6 44c0-11 9-18 20-18s20 7 20 18" stroke="#374151" strokeWidth="3" strokeLinecap="round"/>
    <circle cx="26" cy="20" r="9" fill="#4b5563"/>
    <circle cx="26" cy="20" r="9" fill="url(#avatarGrad)"/>
    <path d="M8 44c0-10 8-17 18-17s18 7 18 17" fill="#4b5563"/>
    <path d="M8 44c0-10 8-17 18-17s18 7 18 17" fill="url(#avatarGrad2)"/>
    <defs>
      <radialGradient id="avatarGrad" cx="50%" cy="40%" r="60%">
        <stop offset="0%" stopColor="#6b7280"/>
        <stop offset="100%" stopColor="#374151"/>
      </radialGradient>
      <radialGradient id="avatarGrad2" cx="50%" cy="0%" r="80%">
        <stop offset="0%" stopColor="#6b7280"/>
        <stop offset="100%" stopColor="#374151"/>
      </radialGradient>
    </defs>
  </svg>
);


const LoginForm = ({ onSuccess }) => {
  const [form, setForm]     = useState({ email: '', password: '' });
  const [remember, setRem]  = useState(false);
  const [loading, setLoad]  = useState(false);
  const [error, setError]   = useState('');

  const handleChange = (e) => {
    setError('');
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError('Please enter your email and password.');
      return;
    }
    setLoad(true);
    setError('');
    try {
      const data = await loginUser(form);
      setAuthData(data.token, data.user);
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoad(false);
    }
  };

  return (
    <form id="login-form" onSubmit={handleSubmit} noValidate>
      {error && (
        <div className="error-message" role="alert">
          <AlertIcon /> {error}
        </div>
      )}

      <div className="form-group">
        <div className="input-wrapper">
          <span className="input-icon"><UserIcon /></span>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            className="form-input"
            placeholder="Email address"
            value={form.email}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="form-group">
        <div className="input-wrapper">
          <span className="input-icon"><LockIcon /></span>
          <input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            className="form-input"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="form-footer-row">
        <label htmlFor="login-remember" className="remember-label">
          <input
            id="login-remember"
            type="checkbox"
            checked={remember}
            onChange={() => setRem(r => !r)}
          />
          Remember me
        </label>
        <a href="#" className="forgot-link">Forgot your password?</a>
      </div>

      <button
        id="login-submit-btn"
        type="submit"
        className="btn-primary"
        disabled={loading}
      >
        {loading && <span className="btn-spinner" />}
        {loading ? 'Signing in…' : 'Login'}
      </button>
    </form>
  );
};


const RegisterForm = ({ onSuccess }) => {
  const [form, setForm]   = useState({ name: '', dateOfBirth: '', email: '', password: '' });
  const [loading, setLoad]= useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setError('');
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, dateOfBirth, email, password } = form;
    if (!name || !dateOfBirth || !email || !password) {
      setError('All fields are required.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setLoad(true);
    setError('');
    try {
      const data = await registerUser(form);
      setAuthData(data.token, data.user);
      setSuccess('Account created! Redirecting…');
      setTimeout(onSuccess, 900);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoad(false);
    }
  };

  return (
    <form id="register-form" onSubmit={handleSubmit} noValidate>
      {error && (
        <div className="error-message" role="alert">
          <AlertIcon /> {error}
        </div>
      )}
      {success && (
        <div className="success-message">
          <CheckIcon /> {success}
        </div>
      )}

      <div className="form-group">
        <div className="input-wrapper">
          <span className="input-icon"><UserIcon /></span>
          <input
            id="register-name"
            name="name"
            type="text"
            autoComplete="name"
            className="form-input"
            placeholder="Full name"
            value={form.name}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="form-group">
        <div className="input-wrapper">
          <span className="input-icon"><CalendarIcon /></span>
          <input
            id="register-dob"
            name="dateOfBirth"
            type="date"
            className="form-input"
            placeholder="Date of birth"
            value={form.dateOfBirth}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="form-group">
        <div className="input-wrapper">
          <span className="input-icon"><MailIcon /></span>
          <input
            id="register-email"
            name="email"
            type="email"
            autoComplete="email"
            className="form-input"
            placeholder="Email address"
            value={form.email}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="form-group" style={{ marginBottom: 20 }}>
        <div className="input-wrapper">
          <span className="input-icon"><LockIcon /></span>
          <input
            id="register-password"
            name="password"
            type="password"
            autoComplete="new-password"
            className="form-input"
            placeholder="Password (min 6 chars)"
            value={form.password}
            onChange={handleChange}
          />
        </div>
      </div>

      <button
        id="register-submit-btn"
        type="submit"
        className="btn-primary"
        disabled={loading}
      >
        {loading && <span className="btn-spinner" />}
        {loading ? 'Creating account…' : 'Create Account'}
      </button>
    </form>
  );
};


const AuthPage = () => {
  const navigate = useNavigate();
  const [activeTab, setTab] = useState('login');

  const handleSuccess = () => navigate('/dashboard');

  return (
    <div className="auth-page">
      <div className="auth-card">
    
        <div className="auth-card-header">
          <h1>{activeTab === 'login' ? 'Sign In' : 'Sign Up'}</h1>
          
          <div className="avatar-wrapper">
            <AvatarSVG />
          </div>
        </div>

        <div className="auth-card-body">
         
          <div className="auth-tabs" role="tablist">
            <button
              id="tab-login"
              role="tab"
              aria-selected={activeTab === 'login'}
              className={`auth-tab ${activeTab === 'login' ? 'active' : ''}`}
              onClick={() => setTab('login')}
            >
              Login
            </button>
            <button
              id="tab-register"
              role="tab"
              aria-selected={activeTab === 'register'}
              className={`auth-tab ${activeTab === 'register' ? 'active' : ''}`}
              onClick={() => setTab('register')}
            >
              Register
            </button>
          </div>

        
          {activeTab === 'login'
            ? <LoginForm    onSuccess={handleSuccess} />
            : <RegisterForm onSuccess={handleSuccess} />
          }

          <p style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-muted)', marginTop: 22 }}>
            {activeTab === 'login'
              ? <>Don't have an account?{' '}<span style={{ color:'var(--cyan-400)', cursor:'pointer' }} onClick={() => setTab('register')}>Sign up</span></>
              : <>Already have an account?{' '}<span style={{ color:'var(--cyan-400)', cursor:'pointer' }} onClick={() => setTab('login')}>Sign in</span></>
            }
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
