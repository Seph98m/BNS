import { useEffect, useState } from 'react';
import API from '../utils/api';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [reports, setReports] = useState([]);
  const [children, setChildren] = useState([]);
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '', role: 'BHW Co-Monitor' });
  const [newReport, setNewReport] = useState({ title: '', description: '' });
  const [newChild, setNewChild] = useState({ name: '', age: '', guardian: '', address: '', weight: '', height: '' });
  const [mothers, setMothers] = useState([]);
const [newMother, setNewMother] = useState({ 
  name: '', age: '', address: '', barangay: '',
  contactNumber: '', weight: '', height: '',
  infantId: ''  
});

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    try {
      const [uRes, rRes, cRes,mRes] = await Promise.all([
        API.get('/users'),
        API.get('/reports'),
        API.get('/children'),
        API.get("/lactating")
      ]);
      setUsers(uRes.data);
      setReports(rRes.data);
      setChildren(cRes.data);
      setMothers(mRes.data);
    } catch (err) {
      console.error(err);
    }
  };



const deleteMother = async (id) => {
  await API.delete(`/lactating-mothers/${id}`);
  setMothers(mothers.filter(m => m._id !== id));
};
  

  const deleteUser = async (id) => {
    await API.delete(`/users/${id}`);
    setUsers(users.filter(u => u._id !== id));
  };

  const deleteReport = async (id) => {
    await API.delete(`/reports/${id}`);
    setReports(reports.filter(r => r._id !== id));
  };

  const deleteChild = async (id) => {
    await API.delete(`/children/${id}`);
    setChildren(children.filter(c => c._id !== id));
  };

  const addUser = async () => {
    try {
      await API.post('/auth/register', newUser);
      setNewUser({ name: '', email: '', password: '', role: 'BHW Co-Monitor' });
      fetchAll();
    } catch (err) {
      alert(err.response?.data?.message || 'Error adding user');
    }
  };

  const addReport = async () => {
  if (!newReport.title) {
    alert('Lagyan ng title!');
    return;
  }
  try {
    await API.post('/reports', {
      title: newReport.title,
      description: newReport.description
    });
    setNewReport({ title: '', description: '' });
    fetchAll();
  } catch (err) {
    console.error(err);
    alert('Error adding report');
  }
};


  const addChild = async () => {
    try {
      await API.post('/children', newChild);
      setNewChild({ name: '', age: '', guardian: '', address: '', weight: '', height: '' });
      fetchAll();
    } catch (err) {
      alert('Error adding child');
    }
  };


  const addMother = async () => {
  if (!newMother.name) {
    alert('Lagyan ng name!');
    return;
  }
  try {
    await API.post('/lactating', newMother);
    setNewMother({ 
      name: '', age: '', address: '', barangay: '',
      contactNumber: '', weight: '', height: '',
      infantName: '', infantAge: '' 
    });
    fetchAll();
  } catch (err) {
    alert('Error adding lactating mother');
  }
};





  

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700&family=DM+Sans:wght@400;500&display=swap');
        .dash-root {
         min-height:100vh;
          background:rgba(0,0,0,0,5);
           font-family:'DM Sans',
           sans-serif; 
           padding:32px 24px; }
        .dash-title { 
        font-family:'Sora',sans-serif;
         font-size:26px;
          font-weight:700;
           color:#fff;
            margin-bottom:4px; }
        .dash-sub {
         font-size:14px; color:rgba(255,255,255,0.4); margin-bottom:28px; }
        .stats-grid {
         display:grid; grid-template-columns:repeat(auto-fit,minmax(180px,1fr)); gap:16px; margin-bottom:32px; }
        .stat-card { background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.08); border-radius:20px; padding:24px; transition:transform 0.2s; }
        .stat-card:hover { transform:translateY(-2px); }
        .stat-icon { font-size:22px; width:44px; height:44px; border-radius:12px; display:flex; align-items:center; justify-content:center; margin-bottom:12px; }
        .stat-card.blue .stat-icon { background:rgba(37,99,235,0.15); }
        .stat-card.green .stat-icon { background:rgba(5,150,105,0.15); }
        .stat-card.purple .stat-icon { background:rgba(124,58,237,0.15); }
        .stat-value { font-family:'Sora',sans-serif; font-size:32px; font-weight:700; color:#fff; margin-bottom:4px; }
        .stat-label { font-size:13px; color:rgba(255,255,255,0.45); }
        .tabs { display:flex; gap:8px; margin-bottom:24px; border-bottom:1px solid rgba(255,255,255,0.08); }
        .tab-btn { padding:10px 20px; border:none; background:none; color:rgba(255,255,255,0.4); font-family:'DM Sans',sans-serif; font-size:14px; cursor:pointer; border-bottom:2px solid transparent; margin-bottom:-1px; transition:all 0.2s; }
        .tab-btn:hover { color:rgba(255,255,255,0.8); }
        .tab-btn.active { color:#fff; border-bottom-color:#2563eb; font-weight:600; }
        .section-card { background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.08); border-radius:20px; padding:24px; margin-bottom:24px; }
        .section-title { font-family:'Sora',sans-serif; font-size:15px; font-weight:600; color:#fff; margin-bottom:16px; }
        .form-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(180px,1fr)); gap:10px; margin-bottom:12px; }
        .form-input { padding:10px 14px; border-radius:10px; border:1px solid rgba(255,255,255,0.1); background:rgba(255,255,255,0.05); color:#fff; font-size:13px; font-family:'DM Sans',sans-serif; outline:none; }
        .form-input::placeholder { color:rgba(255,255,255,0.25); }
        .form-input:focus { border-color:rgba(37,99,235,0.5); }
        .form-select { padding:10px 14px; border-radius:10px; border:1px solid rgba(255,255,255,0.1); background:#1a1d27; color:#fff; font-size:13px; font-family:'DM Sans',sans-serif; outline:none; }
        .add-btn { padding:10px 20px; border-radius:10px; border:none; background:linear-gradient(135deg,#1d4ed8,#2563eb); color:#fff; font-size:13px; font-weight:600; font-family:'Sora',sans-serif; cursor:pointer; transition:all 0.2s; box-shadow:0 4px 16px rgba(37,99,235,0.3); }
        .add-btn:hover { transform:translateY(-1px); filter:brightness(1.1); }
        table { width:100%; border-collapse:collapse; margin-top:16px; }
        th { text-align:left; font-size:11px; font-weight:600; letter-spacing:0.08em; text-transform:uppercase; color:rgba(255,255,255,0.35); padding:10px 12px; border-bottom:1px solid rgba(255,255,255,0.06); }
        td { padding:12px; font-size:13px; color:rgba(255,255,255,0.75); border-bottom:1px solid rgba(255,255,255,0.04); }
        tr:last-child td { border-bottom:none; }
        tr:hover td { background:rgba(255,255,255,0.02); }
        .del-btn { padding:5px 12px; border-radius:8px; border:1px solid rgba(239,68,68,0.3); background:rgba(239,68,68,0.1); color:#fca5a5; font-size:12px; cursor:pointer; transition:all 0.2s; }
        .del-btn:hover { background:rgba(239,68,68,0.2); }
        .badge { padding:3px 10px; border-radius:20px; font-size:11px; font-weight:600; }
        .badge-blue { background:rgba(37,99,235,0.15); color:#60a5fa; border:1px solid rgba(37,99,235,0.3); }
        .badge-green { background:rgba(5,150,105,0.15); color:#34d399; border:1px solid rgba(5,150,105,0.3); }
        .empty { color:rgba(255,255,255,0.3); font-size:14px; text-align:center; padding:32px; }
      `}</style>

      <div className="dash-root">
        <h1 className="dash-title">Admin Dashboard 🛡️</h1>
        <p className="dash-sub">Pangkalahatang pamamahala ng BNS Monitor</p>

        <div className="stats-grid">
  <div className="stat-card blue">
    <div className="stat-icon">👥</div>
    <div className="stat-value">{users.length}</div>
    <div className="stat-label">Total Users</div>
  </div>
  <div className="stat-card green">
    <div className="stat-icon">👶</div>
    <div className="stat-value">{children.length}</div>
    <div className="stat-label">Total Children</div>
  </div>
  <div className="stat-card purple">
    <div className="stat-icon">📋</div>
    <div className="stat-value">{reports.length}</div>
    <div className="stat-label">Total Reports</div>
  </div>
  <div className="stat-card orange">
    <div className="stat-icon">🤱</div>
    <div className="stat-value">{mothers.length}</div>
    <div className="stat-label">Total Lactating Mothers</div>
  </div>
</div>

        

        {['users', 'children', 'reports', 'mothers'].map(tab => (
          <button key={tab} className={`tab-btn ${activeTab===tab?'active':''}`}
          onClick={() => setActiveTab(tab)}>
            {tab==='users' ? '👥 Users' : 
            tab==='children' ? '👶 Children' :
            tab==='reports' ? '📋 Reports' :
     '🤱 Lactating Mothers'}
  </button>
))}
        {activeTab === 'users' && (
          <div className="section-card">
            <div className="section-title">Mag-add ng User</div>
            <div className="form-grid">
              <input className="form-input" placeholder="Name" value={newUser.name}
                onChange={e => setNewUser({...newUser, name: e.target.value})} />
              <input className="form-input" placeholder="Email" value={newUser.email}
                onChange={e => setNewUser({...newUser, email: e.target.value})} />
              <input className="form-input" type="password" placeholder="Password" value={newUser.password}
                onChange={e => setNewUser({...newUser, password: e.target.value})} />
              <select className="form-select" value={newUser.role}
                onChange={e => setNewUser({...newUser, role: e.target.value})}>
                <option value="BHW Co-Monitor">BHW Co-Monitor</option>
                <option value="Admin">Admin</option>
              </select>
            </div>
            <button className="add-btn" onClick={addUser}>+ Add User</button>
            <table>
              <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Action</th></tr></thead>
              <tbody>
                {users.length === 0 ? (
                  <tr><td colSpan="4"><div className="empty">Walang users pa.</div></td></tr>
                ) : users.map(u => (
                  <tr key={u._id}>
                    <td>{u.name}</td><td>{u.email}</td>
                    <td><span className={`badge ${u.role==='Admin'?'badge-blue':'badge-green'}`}>{u.role}</span></td>
                    <td><button className="del-btn" onClick={() => deleteUser(u._id)}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}


        {activeTab === 'mothers' && (
  <div className="section-card">
    <div className="section-title">Mag-add ng Lactating Mother</div>
    <div className="form-grid">
      <input className="form-input" placeholder="Name" value={newMother.name}
        onChange={e => setNewMother({...newMother, name: e.target.value})} />
      <input className="form-input" placeholder="Age" type="number" value={newMother.age}
        onChange={e => setNewMother({...newMother, age: e.target.value})} />
      <input className="form-input" placeholder="Address" value={newMother.address}
        onChange={e => setNewMother({...newMother, address: e.target.value})} />
      <input className="form-input" placeholder="Barangay" value={newMother.barangay}
        onChange={e => setNewMother({...newMother, barangay: e.target.value})} />
      <input className="form-input" placeholder="Contact Number" value={newMother.contactNumber}
        onChange={e => setNewMother({...newMother, contactNumber: e.target.value})} />
      <input className="form-input" placeholder="Weight (kg)" type="number" value={newMother.weight}
        onChange={e => setNewMother({...newMother, weight: e.target.value})} />
      <input className="form-input" placeholder="Height (cm)" type="number" value={newMother.height}
        onChange={e => setNewMother({...newMother, height: e.target.value})} />

      {/* Dropdown ng Children */}
      <select className="form-select" value={newMother.infantId}
        onChange={e => setNewMother({...newMother, infantId: e.target.value})}>
        <option value="">-- Piliin ang Infant (Child) --</option>
        {children.map(c => (
          <option key={c._id} value={c._id}>
            {c.name} ({c.age} yrs)
          </option>
        ))}
      </select>
    </div>

    <button className="add-btn" onClick={addMother}>+ Add Lactating Mother</button>

    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Age</th>
          <th>Barangay</th>
          <th>Contact</th>
          <th>Infant</th>
          <th>Registered By</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {mothers.length === 0 ? (
          <tr><td colSpan="7">
            <div className="empty">Walang lactating mothers pa.</div>
          </td></tr>
        ) : mothers.map(m => (
          <tr key={m._id}>
            <td>{m.name}</td>
            <td>{m.age}</td>
            <td>{m.barangay}</td>
            <td>{m.contactNumber}</td>
            <td>{m.infant?.name || 'N/A'}</td>
            <td>{m.registeredBy?.name || 'N/A'}</td>
            <td>
              <button className="del-btn" 
                onClick={() => deleteMother(m._id)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)}


        

        {activeTab === 'children' && (
          <div className="section-card">
            <div className="section-title">Mag-add ng Bata</div>
            <div className="form-grid">
              <input className="form-input" placeholder="Name" value={newChild.name}
                onChange={e => setNewChild({...newChild, name: e.target.value})} />
              <input className="form-input" placeholder="Age" type="number" value={newChild.age}
                onChange={e => setNewChild({...newChild, age: e.target.value})} />
              <input className="form-input" placeholder="Guardian" value={newChild.guardian}
                onChange={e => setNewChild({...newChild, guardian: e.target.value})} />
              <input className="form-input" placeholder="Address" value={newChild.address}
                onChange={e => setNewChild({...newChild, address: e.target.value})} />
              <input className="form-input" placeholder="Weight (kg)" type="number" value={newChild.weight}
                onChange={e => setNewChild({...newChild, weight: e.target.value})} />
              <input className="form-input" placeholder="Height (cm)" type="number" value={newChild.height}
                onChange={e => setNewChild({...newChild, height: e.target.value})} />
            </div>
            <button className="add-btn" onClick={addChild}>+ Add Child</button>
            <table>
              <thead><tr><th>Name</th><th>Age</th><th>Guardian</th><th>Address</th><th>Weight</th><th>Height</th><th>Action</th></tr></thead>
              <tbody>
                {children.length === 0 ? (
                  <tr><td colSpan="7"><div className="empty">Walang bata pa.</div></td></tr>
                ) : children.map(c => (
                  <tr key={c._id}>
                    <td>{c.name}</td><td>{c.age}</td><td>{c.guardian}</td>
                    <td>{c.address}</td><td>{c.weight} kg</td><td>{c.height} cm</td>
                    <td><button className="del-btn" onClick={() => deleteChild(c._id)}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'reports' && (
  <div className="section-card">
    <div className="section-title">Mag-add ng Report</div>
    <div className="form-grid">
      <input className="form-input" placeholder="Title" value={newReport.title}
        onChange={e => setNewReport({...newReport, title: e.target.value})} />
      <input className="form-input" placeholder="Description" value={newReport.description}
        onChange={e => setNewReport({...newReport, description: e.target.value})} />
    </div>
    <button className="add-btn" onClick={addReport}>+ Add Report</button>
    <table>
      <thead>
        <tr>
          <th>Title</th>
          <th>Description</th>
          <th>Created By</th>
          <th>Date</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {reports.length === 0 ? (
          <tr><td colSpan="5"><div className="empty">Walang reports pa.</div></td></tr>
        ) : reports.map(r => (
          <tr key={r._id}>
            <td>{r.title}</td>
            <td>{r.description}</td>
            <td>{r.createdBy?.name || 'N/A'}</td>
            <td>{new Date(r.createdAt).toLocaleDateString()}</td>
            <td>
              <button className="del-btn" onClick={() => deleteReport(r._id)}>Delete</button>
            </td>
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

export default AdminDashboard;