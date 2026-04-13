import { useEffect, useState } from 'react';
import API from '../utils/api';

const CoMonitorDashboard = () => {
  const [reports, setReports] = useState([]);
  const [children, setChildren] = useState([]);
  const [mothers, setMothers] = useState([]);
  const [activeTab, setActiveTab] = useState('reports');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [rRes, cRes, mRes] = await Promise.all([
          API.get('/reports'),
          API.get('/children'),
          API.get('/lactating'),
        ]);
        setReports(rRes.data);
        setChildren(cRes.data);
        setMothers(mRes.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700&family=DM+Sans:wght@400;500&display=swap');
        .dash-root { min-height:100vh; background:#0f1117; font-family:'DM Sans',sans-serif; padding:32px 24px; }
        .dash-title { font-family:'Sora',sans-serif; font-size:26px; font-weight:700; color:#fff; margin-bottom:4px; }
        .dash-sub { font-size:14px; color:rgba(255,255,255,0.4); margin-bottom:28px; }
        .stats-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(180px,1fr)); gap:16px; margin-bottom:32px; }
        .stat-card { background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.08); border-radius:20px; padding:24px; transition:transform 0.2s; }
        .stat-card:hover { transform:translateY(-2px); }
        .stat-icon { font-size:22px; width:44px; height:44px; border-radius:12px; display:flex; align-items:center; justify-content:center; margin-bottom:12px; }
        .stat-card.green .stat-icon { background:rgba(5,150,105,0.15); }
        .stat-card.blue .stat-icon { background:rgba(37,99,235,0.15); }
        .stat-card.purple .stat-icon { background:rgba(124,58,237,0.15); }
        .stat-card.orange .stat-icon { background:rgba(234,88,12,0.15); }
        .stat-value { font-family:'Sora',sans-serif; font-size:32px; font-weight:700; color:#fff; margin-bottom:4px; }
        .stat-label { font-size:13px; color:rgba(255,255,255,0.45); }
        .tabs { display:flex; gap:8px; margin-bottom:24px; border-bottom:1px solid rgba(255,255,255,0.08); }
        .tab-btn { padding:10px 20px; border:none; background:none; color:rgba(255,255,255,0.4); font-family:'DM Sans',sans-serif; font-size:14px; cursor:pointer; border-bottom:2px solid transparent; margin-bottom:-1px; transition:all 0.2s; }
        .tab-btn:hover { color:rgba(255,255,255,0.8); }
        .tab-btn.active { color:#fff; border-bottom-color:#059669; font-weight:600; }
        .section-card { background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.08); border-radius:20px; padding:24px; margin-bottom:24px; overflow-x:auto; }
        table { width:100%; border-collapse:collapse; }
        th { text-align:left; font-size:11px; font-weight:600; letter-spacing:0.08em; text-transform:uppercase; color:rgba(255,255,255,0.35); padding:10px 12px; border-bottom:1px solid rgba(255,255,255,0.06); }
        td { padding:12px; font-size:13px; color:rgba(255,255,255,0.75); border-bottom:1px solid rgba(255,255,255,0.04); }
        tr:last-child td { border-bottom:none; }
        tr:hover td { background:rgba(255,255,255,0.02); }
        .empty { color:rgba(255,255,255,0.3); font-size:14px; text-align:center; padding:32px; }
      `}</style>

      <div className="dash-root">
        <h1 className="dash-title">BHW Co-Monitor Dashboard 🌿</h1>
        <p className="dash-sub">Pangkalahatang tingin sa mga report, bata, at lactating mothers</p>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card green">
            <div className="stat-icon">📋</div>
            <div className="stat-value">{reports.length}</div>
            <div className="stat-label">Total Reports</div>
          </div>
          <div className="stat-card blue">
            <div className="stat-icon">👶</div>
            <div className="stat-value">{children.length}</div>
            <div className="stat-label">Total Children</div>
          </div>
          <div className="stat-card orange">
            <div className="stat-icon">🤱</div>
            <div className="stat-value">{mothers.length}</div>
            <div className="stat-label">Lactating Mothers</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="tabs">
          {['reports', 'children', 'mothers'].map(tab => (
            <button key={tab} className={`tab-btn ${activeTab===tab?'active':''}`}
              onClick={() => setActiveTab(tab)}>
              {tab==='reports' ? '📋 Reports' :
               tab==='children' ? '👶 Children' :
               '🤱 Lactating Mothers'}
            </button>
          ))}
        </div>

        {/* Reports Tab */}
        {activeTab === 'reports' && (
          <div className="section-card">
            <table>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Description</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {reports.length === 0 ? (
                  <tr><td colSpan="3"><div className="empty">Walang reports pa.</div></td></tr>
                ) : reports.map(r => (
                  <tr key={r._id}>
                    <td>{r.title}</td>
                    <td>{r.description}</td>
                    <td>{new Date(r.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Children Tab */}
        {activeTab === 'children' && (
          <div className="section-card">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Guardian</th>
                  <th>Address</th>
                  <th>Weight</th>
                  <th>Height</th>
                </tr>
              </thead>
              <tbody>
                {children.length === 0 ? (
                  <tr><td colSpan="6"><div className="empty">Walang bata pa.</div></td></tr>
                ) : children.map(c => (
                  <tr key={c._id}>
                    <td>{c.name}</td>
                    <td>{c.age}</td>
                    <td>{c.guardian}</td>
                    <td>{c.address}</td>
                    <td>{c.weight} kg</td>
                    <td>{c.height} cm</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Lactating Mothers Tab */}
        {activeTab === 'mothers' && (
          <div className="section-card">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Barangay</th>
                  <th>Contact</th>
                  <th>Infant</th>
                  <th>Registered By</th>
                </tr>
              </thead>
              <tbody>
                {mothers.length === 0 ? (
                  <tr><td colSpan="6"><div className="empty">Walang lactating mothers pa.</div></td></tr>
                ) : mothers.map(m => (
                  <tr key={m._id}>
                    <td>{m.name}</td>
                    <td>{m.age}</td>
                    <td>{m.barangay}</td>
                    <td>{m.contactNumber}</td>
                    <td>{m.infant?.name || 'N/A'}</td>
                    <td>{m.registeredBy?.name || 'N/A'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
};

export default CoMonitorDashboard;