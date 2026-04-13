import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700&family=DM+Sans:wght@400;500&display=swap');
        .navbar {
          background: rgba(15,17,23,0.95);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(255,255,255,0.08);
          padding: 0 32px;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: sticky;
          top: 0;
          z-index: 100;
        }
        .navbar-brand {
          font-family: 'Sora', sans-serif;
          font-weight: 700;
          font-size: 20px;
          color: #fff;
        }
        .navbar-brand span { color: rgba(255,255,255,0.4); font-weight: 400; }
        .navbar-right { display: flex; align-items: center; gap: 12px; }
        .role-pill {
          padding: 4px 14px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          font-family: 'DM Sans', sans-serif;
        }
        .role-pill.admin {
          background: rgba(37,99,235,0.15);
          border: 1px solid rgba(37,99,235,0.3);
          color: #60a5fa;
        }
        .role-pill.bhw {
          background: rgba(5,150,105,0.15);
          border: 1px solid rgba(5,150,105,0.3);
          color: #34d399;
        }
        .logout-btn {
          padding: 7px 16px;
          border-radius: 10px;
          border: 1px solid rgba(255,255,255,0.1);
          background: rgba(255,255,255,0.05);
          color: rgba(255,255,255,0.6);
          font-size: 13px;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          transition: all 0.2s;
        }
        .logout-btn:hover {
          background: rgba(239,68,68,0.15);
          border-color: rgba(239,68,68,0.3);
          color: #fca5a5;
        }
      `}</style>
      <nav className="navbar">
        <div className="navbar-brand">BNS<span> Monitor</span></div>
        {user && (
          <div className="navbar-right">
            <span className={`role-pill ${user.role === 'Admin' ? 'admin' : 'bhw'}`}>
              {user.role === 'Admin' ? '🛡️' : '🌿'} {user.role}
            </span>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </div>
        )}
      </nav>
    </>
  );
}