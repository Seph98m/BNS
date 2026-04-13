import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { useContext, useEffect } from 'react';
import { AuthContext } from './context/AuthContext';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import CoMonitorDashboard from './pages/CoMonitorDashboard';

function App() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return;
    console.log('User role:', user?.role);
    if (user.role === 'admin') navigate('/admin-dashboard');
    else if (user.role === 'BHW Co-Monitor') navigate('/comonitor-dashboard');
  }, [user?.role]);

  return (
    <div style={{ minHeight: '100vh', background: '#0f1117' }}>
      <Navbar />
      <Routes>
        <Route path="/login" element={
          user ? <Navigate to={
            user.role === 'admin' ? '/admin-dashboard' : '/comonitor-dashboard'
          } /> : <Login />
        } />
        {user?.role === 'admin' && (
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
        )}
        {user?.role === 'BHW Co-Monitor' && (
          <Route path="/comonitor-dashboard" element={<CoMonitorDashboard />} />
        )}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </div>
  );
}

export default App;