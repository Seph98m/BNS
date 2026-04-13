import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const [selectedRole, setSelectedRole] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/v1/auth/login', { email, password });
      const userRole = res.data.role;
      login(res.data.token, res.data.role);
      if (userRole === 'Admin') navigate('/admin-dashboard');
      else if (userRole === 'BHW') navigate('/comonitor-dashboard');
      else navigate('/field-dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  const roles = [
    {
      key: 'admin',
      label: 'BNS Admin',
      icon: '🛡️',
      description: 'System administrator',
      accent: '#2563eb',
      bg: 'rgba(37,99,235,0.08)',
      border: 'rgba(37,99,235,0.25)',
      hoverBorder: '#2563eb',
    },
    {
      key: 'bhw',
      label: 'BHW / Co-Monitor',
      icon: '🌿',
      description: 'Barangay health worker',
      accent: '#059669',
      bg: 'rgba(5,150,105,0.08)',
      border: 'rgba(5,150,105,0.25)',
      hoverBorder: '#059669',
    },
  ];

  const activeRole = roles.find(r => r.key === selectedRole);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700&family=DM+Sans:wght@400;500&display=swap');

     

        .login-root {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(0,0,0,0,4)
          font-family: 'DM Sans', sans-serif;
          padding: 24px;
          position: relative;
          overflow: hidden;
        }

        .login-root::before {
          content: '';
          position: absolute;
          width: 600px;
          height: 600px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(37,99,235,0.15) 0%, transparent 70%);
          top: -200px;
          left: -200px;
          pointer-events: none;
        }

        .login-root::after {
          content: '';
          position: absolute;
          width: 500px;
          height: 500px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(5,150,105,0.12) 0%, transparent 70%);
          bottom: -150px;
          right: -150px;
          pointer-events: none;
        }

        .login-card {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 24px;
          padding: 48px 40px;
          width: 100%;
          max-width: 420px;
          backdrop-filter: blur(20px);
          box-shadow: 0 24px 80px rgba(0,0,0,0.5);
          position: relative;
          z-index: 1;
          animation: cardIn 0.5s cubic-bezier(0.16,1,0.3,1) both;
        }

        @keyframes cardIn {
          from { opacity: 0; transform: translateY(24px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }

        .login-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 36px;
        }

        .login-logo-icon {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          background: linear-gradient(135deg, #2563eb, #059669);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
        }

        .login-logo-text {
          font-family: 'Sora', sans-serif;
          font-weight: 700;
          font-size: 18px;
          color: #fff;
          letter-spacing: -0.3px;
        }

        .login-logo-text span {
          color: rgba(255,255,255,0.4);
          font-weight: 400;
        }

        .step-heading {
          font-family: 'Sora', sans-serif;
          font-size: 22px;
          font-weight: 700;
          color: #fff;
          margin-bottom: 6px;
        }

        .step-sub {
          font-size: 14px;
          color: rgba(255,255,255,0.45);
          margin-bottom: 28px;
        }

        .role-grid {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .role-card {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 18px 20px;
          border-radius: 16px;
          border: 1px solid;
          cursor: pointer;
          background: transparent;
          width: 100%;
          text-align: left;
          transition: all 0.2s ease;
          position: relative;
          overflow: hidden;
        }

        .role-card:hover { transform: translateX(4px); }

        .role-icon {
          font-size: 26px;
          width: 48px;
          height: 48px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .role-info { flex: 1; }

        .role-name {
          font-family: 'Sora', sans-serif;
          font-size: 15px;
          font-weight: 600;
          color: #fff;
          margin-bottom: 2px;
        }

        .role-desc {
          font-size: 12px;
          color: rgba(255,255,255,0.4);
        }

        .role-arrow {
          font-size: 18px;
          color: rgba(255,255,255,0.3);
          transition: transform 0.2s, color 0.2s;
        }

        .role-card:hover .role-arrow {
          transform: translateX(4px);
          color: rgba(255,255,255,0.8);
        }

        .form-step {
          animation: slideIn 0.35s cubic-bezier(0.16,1,0.3,1) both;
        }

        @keyframes slideIn {
          from { opacity: 0; transform: translateX(20px); }
          to   { opacity: 1; transform: translateX(0); }
        }

        .back-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: none;
          border: none;
          color: rgba(255,255,255,0.45);
          font-size: 13px;
          cursor: pointer;
          padding: 0;
          margin-bottom: 28px;
          font-family: 'DM Sans', sans-serif;
          transition: color 0.2s;
        }

        .back-btn:hover { color: rgba(255,255,255,0.8); }

        .role-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 500;
          margin-bottom: 20px;
        }

        .form-label {
          display: block;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.4);
          margin-bottom: 8px;
        }

        .form-input {
          width: 100%;
          padding: 13px 16px;
          border-radius: 12px;
          border: 1px solid rgba(255,255,255,0.1);
          background: rgba(255,255,255,0.05);
          color: #fff;
          font-size: 14px;
          font-family: 'DM Sans', sans-serif;
          outline: none;
          transition: border-color 0.2s, background 0.2s;
          margin-bottom: 18px;
        }

        .form-input::placeholder { color: rgba(255,255,255,0.2); }
        .form-input:focus { background: rgba(255,255,255,0.08); }

        .error-box {
          background: rgba(239,68,68,0.1);
          border: 1px solid rgba(239,68,68,0.3);
          border-radius: 10px;
          padding: 10px 14px;
          color: #fca5a5;
          font-size: 13px;
          margin-bottom: 18px;
        }

        .submit-btn {
          width: 100%;
          padding: 14px;
          border: none;
          border-radius: 14px;
          font-size: 15px;
          font-weight: 600;
          font-family: 'Sora', sans-serif;
          color: #fff;
          cursor: pointer;
          transition: all 0.2s ease;
          margin-top: 4px;
        }

        .submit-btn:hover { transform: translateY(-1px); filter: brightness(1.1); }
        .submit-btn:active { transform: translateY(0); }
        .submit-btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

        .spinner {
          display: inline-block;
          width: 14px;
          height: 14px;
          border: 2px solid rgba(255,255,255,0.4);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
          margin-right: 8px;
          vertical-align: middle;
        }

        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>

      <div className="login-root">
        <div className="login-card">
          <div className="login-logo">
            <div className="login-logo-icon">🏥</div>
            <div className="login-logo-text">BNS<span> Portal</span></div>
          </div>

          {!selectedRole ? (
            <div>
              <h1 className="step-heading">Choose your Role</h1>
              <p className="step-sub">Pumili ng role para makapag-login.</p>
              <div className="role-grid">
                {roles.map(role => (
                  <button
                    key={role.key}
                    className="role-card"
                    style={{ borderColor: role.border, backgroundColor: role.bg }}
                    onClick={() => setSelectedRole(role.key)}
                    onMouseEnter={e => e.currentTarget.style.borderColor = role.hoverBorder}
                    onMouseLeave={e => e.currentTarget.style.borderColor = role.border}
                  >
                    <div className="role-icon" style={{ background: role.bg, border: `1px solid ${role.border}` }}>
                      {role.icon}
                    </div>
                    <div className="role-info">
                      <div className="role-name">{role.label}</div>
                      <div className="role-desc">{role.description}</div>
                    </div>
                    <div className="role-arrow">→</div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="form-step">
              <button className="back-btn" onClick={() => { setSelectedRole(null); setError(''); }}>
                ← Back
              </button>
              <div
                className="role-badge"
                style={{
                  background: activeRole.bg,
                  border: `1px solid ${activeRole.border}`,
                  color: activeRole.accent,
                }}
              >
                {activeRole.icon} {activeRole.label}
              </div>
              <h2 className="step-heading" style={{ fontSize: '20px', marginBottom: 4 }}>
                Mag-login
              </h2>
              <p className="step-sub" style={{ marginBottom: 24 }}>
                Ilagay ang iyong credentials sa ibaba.
              </p>
              {error && <div className="error-box">{error}</div>}
              <form onSubmit={handleSubmit}>
                <label className="form-label">Email Address</label>
                <input
                  className="form-input"
                  type="email"
                  required
                  placeholder="you@example.com"
                  onFocus={e => e.target.style.borderColor = activeRole.accent}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                  onChange={e => setEmail(e.target.value)}
                />
                <label className="form-label">Password</label>
                <input
                  className="form-input"
                  type="password"
                  required
                  placeholder=""
                  onFocus={e => e.target.style.borderColor = activeRole.accent}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                  onChange={e => setPassword(e.target.value)}
                />
                <button
                  type="submit"
                  className="submit-btn"
                  disabled={isLoading}
                  style={{
                    background: selectedRole === 'admin'
                      ? 'linear-gradient(135deg, #1d4ed8, #2563eb)'
                      : 'linear-gradient(135deg, #047857, #059669)',
                    boxShadow: selectedRole === 'admin'
                      ? '0 8px 32px rgba(37,99,235,0.35)'
                      : '0 8px 32px rgba(5,150,105,0.35)',
                  }}
                >
                  {isLoading && <span className="spinner" />}
                  {isLoading ? 'Nag-login...' : 'Mag-Login'}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Login;