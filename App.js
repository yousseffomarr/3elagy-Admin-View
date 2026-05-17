import React, { useState, useEffect } from 'react';

// ─── CORE CONSTANTS & SEED DATA ───
const ROLES = {
  super: { pass: 'super2024', label: 'Super Admin', abbr: 'SA', av: 'av-s', pages: ['dashboard', 'pharmacies', 'blood', 'labs', 'profile-requests', 'feedback', 'settings'] },
  pharmacy: { pass: 'pharma2024', label: 'Pharmacy Admin', abbr: 'PA', av: 'av-p', pages: ['dashboard', 'med-requests', 'stock', 'settings'] },
  lab: { pass: 'lab2024', label: 'Lab Admin', abbr: 'LA', av: 'av-l', pages: ['dashboard', 'lab-bookings', 'schedule', 'settings'] },
  blood: { pass: 'blood2024', label: 'Blood Bank Admin', abbr: 'BA', av: 'av-b', pages: ['dashboard', 'blood-requests', 'donations', 'inventory', 'settings'] }
};

const INITIAL_MED = [
  { id: 1, patient: 'Ahmed Sami', pharmacy: 'Cairo Central', drug: 'Amoxicillin 500mg', qty: 2, time: '09:14', st: 'Pending' },
  { id: 2, patient: 'Laila Fahmy', pharmacy: 'Alexandria SeaCare', drug: 'Metformin 850mg', qty: 1, time: '09:32', st: 'Approved' },
  { id: 3, patient: 'Omar Nour', pharmacy: 'Heliopolis MedPlus', drug: 'Ibuprofen 400mg', qty: 3, time: '10:01', st: 'Pending' },
  { id: 4, patient: 'Hana Khalil', pharmacy: 'Maadi Family', drug: 'Panadol Extra', qty: 2, time: '10:18', st: 'Rejected' },
  { id: 5, patient: 'Tariq Adel', pharmacy: 'Nasr City MedStore', drug: 'Omeprazole 20mg', qty: 1, time: '10:45', st: 'Pending' },
  { id: 6, patient: 'Nour Ibrahim', pharmacy: 'Cairo Central', drug: 'Amoxiclav 625mg', qty: 1, time: '11:02', st: 'Pending' }
];

const INITIAL_LAB = [
  { id: 1, patient: 'Rasha Nour', lab: 'BioAnalysis Cairo', test: 'CBC + CRP', time: '08:00', st: 'Completed', result: 'Ready', phone: '01001234567' },
  { id: 2, patient: 'Bassem Ali', lab: 'Heliopolis DiagLab', test: 'Liver Function', time: '09:30', st: 'In-progress', result: 'Pending', phone: '01119876543' },
  { id: 3, patient: 'Sara Mostafa', lab: 'Giza GenomicsLab', test: 'Thyroid TSH/T4', time: '10:00', st: 'Pending', result: '—', phone: '01234567890' },
  { id: 4, patient: 'Kareem Farouk', lab: 'Alexandria PathLab', test: 'HbA1c (Diabetes)', time: '11:30', st: 'Pending', result: '—', phone: '01098765432' },
  { id: 5, patient: 'Dina Mahmoud', lab: 'BioAnalysis Cairo', test: 'Lipid Profile', time: '13:00', st: 'Pending', result: '—', phone: '01155443322' }
];

const INITIAL_BLOOD_REQ = [
  { id: 1, patient: 'Yusuf Gamal', hospital: 'Cairo Univ. Hospital', type: 'O+', units: 2, urgency: 'Critical', time: '08:30', st: 'Fulfilled', phone: '01011223344' },
  { id: 2, patient: 'Mona Essam', hospital: 'Ain Shams Hospital', type: 'A-', units: 1, urgency: 'Urgent', time: '09:15', st: 'Pending', phone: '01099887766' },
  { id: 3, patient: 'Khaled Samir', hospital: 'Giza General', type: 'B+', units: 3, urgency: 'Normal', time: '10:00', st: 'Pending', phone: '01033445566' }
];

const INITIAL_PROFILES = [
  { id: 1, user: 'Mariam Tarek', av: 'MT', field: 'Phone Number', old: '+20 10 1234 5678', nw: '+20 11 9999 0000', time: '2h ago', st: 'Pending' },
  { id: 2, user: 'Hassan Omar', av: 'HO', field: 'Email', old: 'hassan@old.com', nw: 'hassan.omar@gmail.com', time: '3h ago', st: 'Pending' },
  { id: 3, user: 'Nadia Fawzy', av: 'NF', field: 'Date of Birth', old: '1990-03-12', nw: '1992-03-12', time: '5h ago', st: 'Pending' }
];

const DONATIONS = [
  { id: 1, donor: 'Amira Hassan', type: 'O+', date: '2026-05-16', st: 'Scheduled', phone: '01077889900' },
  { id: 2, donor: 'Fady Girgis', type: 'A+', date: '2026-05-16', st: 'Completed', phone: '01022334455' },
  { id: 3, donor: 'Rana Youssef', type: 'B-', date: '2026-05-17', st: 'Scheduled', phone: '01044556677' }
];

const FEEDBACK = [
  { user: 'Sara M.', rating: 5, text: 'Excellent service! Lab booking was fast and results arrived on time.', service: 'Lab', time: '1h ago' },
  { user: 'Tarek A.', rating: 4, text: 'Good experience. Pharmacy pickup was smooth, though waiting times could improve.', service: 'Pharmacy', time: '3h ago' },
  { user: 'Heba K.', rating: 3, text: 'Blood bank staff were helpful but the process was a bit slow. Would appreciate online status updates.', service: 'Blood Bank', time: '6h ago' },
  { user: 'Amr S.', rating: 5, text: 'Very intuitive app. Booked a lab test and got results the same day. Highly recommended!', service: 'Lab', time: '1d ago' }
];

const STOCK = [
  { name: 'Amoxicillin 500mg', qty: 284, lv: 'ok' }, { name: 'Metformin 850mg', qty: 156, lv: 'ok' },
  { name: 'Ibuprofen 400mg', qty: 42, lv: 'low' }, { name: 'Panadol Extra', qty: 198, lv: 'ok' },
  { name: 'Omeprazole 20mg', qty: 89, lv: 'ok' }, { name: 'Amoxiclav 625mg', qty: 12, lv: 'crit' },
  { name: 'Aspirin 100mg', qty: 330, lv: 'ok' }, { name: 'Atorvastatin 40mg', qty: 67, lv: 'low' }
];

const SCHED = [
  { t: '08:00', busy: 100 }, { t: '09:00', busy: 80 }, { t: '10:00', busy: 60 }, { t: '11:00', busy: 35 },
  { t: '12:00', busy: 20 }, { t: '13:00', busy: 50 }, { t: '14:00', busy: 25 }, { t: '15:00', busy: 70 }
];

const BLOOD_INV = [
  { tp: 'A+', u: 312, p: 68 }, { tp: 'B+', u: 248, p: 55 }, { tp: 'O+', u: 421, p: 92 }, { tp: 'AB+', u: 89, p: 20 },
  { tp: 'A-', u: 54, p: 12 }, { tp: 'B-', u: 38, p: 8 }, { tp: 'O-', u: 167, p: 37 }, { tp: 'AB-', u: 22, p: 5 }
];

const PAGE_META = {
  dashboard: { title: 'Dashboard Overview', sub: 'Welcome to your admin dashboard' },
  pharmacies: { title: 'Pharmacies', sub: 'Manage all registered pharmacies across the platform' },
  blood: { title: 'Blood Banks', sub: 'Monitor blood supply, donations, and emergency requests' },
  labs: { title: 'Laboratories', sub: 'Track diagnostics, test bookings, and lab performance' },
  'profile-requests': { title: 'Profile Requests', sub: 'Review and approve patient profile update requests' },
  feedback: { title: 'Customer Feedback', sub: 'View ratings and feedback from patients' },
  'med-requests': { title: 'Medication Requests', sub: 'Approve or reject medicine reservations' },
  stock: { title: 'Medicine Stock', sub: 'Current inventory levels across your pharmacy' },
  'lab-bookings': { title: 'Lab Bookings', sub: 'Manage test reservations and contact patients' },
  schedule: { title: 'Schedule & Slots', sub: 'Time slot availability and booking management' },
  'blood-requests': { title: 'Blood Requests', sub: 'Manage urgent blood supply requests' },
  donations: { title: 'Donation Requests', sub: 'Track incoming blood donation appointments' },
  inventory: { title: 'Blood Inventory', sub: 'Current blood type stock levels' },
  settings: { title: 'Settings', sub: 'Configure your preferences' }
};

export default function App() {
  // ─── STATE MANAGEMENT ───
  const [currentRole, setCurrentRole] = useState(null);
  const [selectedRoleInput, setSelectedRoleInput] = useState('super');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');
  
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [tabsState, setTabsState] = useState({ pharm: 'med', blood: 'req', lab: 'book' });

  // Live Modifiable Data Pools
  const [medRequests, setMedRequests] = useState(INITIAL_MED);
  const [labBookings, setLabBookings] = useState(INITIAL_LAB);
  const [bloodRequests, setBloodRequests] = useState(INITIAL_BLOOD_REQ);
  const [profileRequests, setProfileRequests] = useState(INITIAL_PROFILES);

  // System Toast System
  const [toastConfig, setToastConfig] = useState({ message: '', visible: false, timerId: null });

  useEffect(() => {
    setCurrentPage('dashboard');
  }, [currentRole]);

  // Load Tabler Icons globally inside the application tree
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@2.44.0/tabler-icons.min.css';
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  // ─── EVENT MUTATORS ───
  const triggerToast = (msg) => {
    if (toastConfig.timerId) clearTimeout(toastConfig.timerId);
    const newTimerId = setTimeout(() => {
      setToastConfig(prev => ({ ...prev, visible: false }));
    }, 2500);
    setToastConfig({ message: msg, visible: true, timerId: newTimerId });
  };

  const updateMedStatus = (id, status, msg) => {
    setMedRequests(prev => prev.map(m => m.id === id ? { ...m, st: status } : m));
    triggerToast(msg);
  };

  const updateLabStatus = (id, status, msg) => {
    setLabBookings(prev => prev.map(l => l.id === id ? { ...l, st: status } : l));
    triggerToast(msg);
  };

  const updateBloodStatus = (id, status, msg) => {
    setBloodRequests(prev => prev.map(b => b.id === id ? { ...b, st: status } : b));
    triggerToast(msg);
  };

  const updateProfileStatus = (id, status, msg) => {
    setProfileRequests(prev => prev.map(p => p.id === id ? { ...p, st: status } : p));
    triggerToast(msg);
  };

  const handleLogin = () => {
    if (ROLES[selectedRoleInput].pass === passwordInput) {
      setCurrentRole(selectedRoleInput);
      setLoginError('');
      setPasswordInput('');
    } else {
      setLoginError('Incorrect password. Check the demo credentials below.');
    }
  };

  const handleLogout = () => {
    setCurrentRole(null);
    setTabsState({ pharm: 'med', blood: 'req', lab: 'book' });
  };

  // ─── UTILITY RENDERERS ───
  const getBadgeElement = (st) => {
    let typeClass = 'bgr';
    if (['Approved', 'Active', 'Fulfilled', 'Completed', 'Scheduled'].includes(st)) typeClass = 'bg';
    else if (['Rejected', 'Suspended', 'Critical'].includes(st)) typeClass = 'br';
    else if (['Pending', 'Urgent', 'In-progress'].includes(st)) typeClass = 'ba';
    else if (st === 'Ready') typeClass = 'bt';
    else if (st === 'Normal') typeClass = 'bb';
    return <span className={`badge ${typeClass}`}>{st}</span>;
  };

  const renderMedicationTable = (showPharmacyColumn) => (
    <div className="tbl-scroll fade-in">
      <table>
        <thead>
          <tr>
            <th>Patient</th>
            {showPharmacyColumn && <th>Pharmacy</th>}
            <th>Drug</th>
            <th>Qty</th>
            <th>Time</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {medRequests.map(r => (
            <tr key={r.id} className="row-item">
              <td className="td-name">{r.patient}</td>
              {showPharmacyColumn && <td>{r.pharmacy}</td>}
              <td>{r.drug}</td>
              <td>×{r.qty}</td>
              <td style={{ color: 'var(--text-hint)' }}>{r.time}</td>
              <td>{getBadgeElement(r.st)}</td>
              <td>
                {r.st === 'Pending' ? (
                  <div className="act-row">
                    <button className="btn btn-ok btn-sm" onClick={() => updateMedStatus(r.id, 'Approved', 'Medication request approved')}>
                      <i className="ti ti-check" aria-hidden="true"></i> Approve
                    </button>
                    <button className="btn btn-no btn-sm" onClick={() => updateMedStatus(r.id, 'Rejected', 'Medication request rejected')}>
                      <i className="ti ti-x" aria-hidden="true"></i> Reject
                    </button>
                  </div>
                ) : '—'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderLabTable = () => (
    <div className="tbl-scroll fade-in">
      <table>
        <thead>
          <tr>
            <th>Patient</th>
            <th>Lab</th>
            <th>Test</th>
            <th>Time</th>
            <th>Status</th>
            <th>Result</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {labBookings.map(r => (
            <tr key={r.id} className="row-item">
              <td className="td-name">{r.patient}</td>
              <td>{r.lab}</td>
              <td>{r.test}</td>
              <td style={{ color: 'var(--text-hint)' }}>{r.time}</td>
              <td>{getBadgeElement(r.st)}</td>
              <td>{getBadgeElement(r.result)}</td>
              <td>
                <div className="act-row">
                  {r.st === 'Pending' && (
                    <>
                      <button className="btn btn-ok btn-sm" onClick={() => updateLabStatus(r.id, 'In-progress', 'Lab booking confirmed')}>
                        <i className="ti ti-check" aria-hidden="true"></i>
                      </button>
                      <button className="btn btn-no btn-sm" onClick={() => updateLabStatus(r.id, 'Rejected', 'Lab booking rejected')}>
                        <i className="ti ti-x" aria-hidden="true"></i>
                      </button>
                    </>
                  )}
                  <button className="btn btn-ghost btn-sm btn-icon" onClick={() => triggerToast(`Calling ${r.patient} — ${r.phone}`)}>
                    <i className="ti ti-phone" aria-hidden="true"></i>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderBloodRequestsTable = () => (
    <div className="tbl-scroll fade-in">
      <table>
        <thead>
          <tr>
            <th>Patient</th>
            <th>Hospital</th>
            <th>Type</th>
            <th>Units</th>
            <th>Urgency</th>
            <th>Time</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bloodRequests.map(r => (
            <tr key={r.id} className="row-item">
              <td className="td-name">{r.patient}</td>
              <td>{r.hospital}</td>
              <td><span className="badge br">{r.type}</span></td>
              <td>×{r.units}</td>
              <td>{getBadgeElement(r.urgency)}</td>
              <td style={{ color: 'var(--text-hint)' }}>{r.time}</td>
              <td>{getBadgeElement(r.st)}</td>
              <td>
                <div className="act-row">
                  {r.st === 'Pending' && (
                    <button className="btn btn-ok btn-sm" onClick={() => updateBloodStatus(r.id, 'Fulfilled', 'Blood request fulfilled')}>
                      <i className="ti ti-check" aria-hidden="true"></i>
                    </button>
                  )}
                  <button className="btn btn-ghost btn-sm btn-icon" onClick={() => triggerToast(`Calling ${r.patient} — ${r.phone}`)}>
                    <i className="ti ti-phone" aria-hidden="true"></i>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderBloodInventoryGrid = () => (
    <div className="bt-grid fade-in">
      {BLOOD_INV.map((b, idx) => {
        const col = b.p < 15 ? 'var(--red)' : b.p < 40 ? 'var(--amber)' : 'var(--green)';
        return (
          <div className="bt-card" key={idx}>
            <div className="bt-type">{b.tp}</div>
            <div className="bt-units">{b.u} units</div>
            <div className="bt-pct" style={{ color: col }}>{b.p}%</div>
            <div className="bt-bar">
              <div className="bt-fill" style={{ width: `${b.p}%`, background: col }}></div>
            </div>
          </div>
        );
      })}
    </div>
  );

  const renderStatCard = (icon, icCls, label, val, trend, trendCls) => (
    <div className="stat-card scale-hover">
      <div className={`stat-icon-wrap ${icCls}`}><i className={`ti ti-${icon}`} aria-hidden="true"></i></div>
      <div className="stat-lbl">{label}</div>
      <div className="stat-num">{val}</div>
      {trend && <div className={`stat-trend ${trendCls || ''}`}>{trend}</div>}
    </div>
  );

  // ─── LOGIN ELEMENT CONDITIONAL BRANCH ───
  if (!currentRole) {
    return (
      <>
        <style>{LOCAL_EMBED_CSS}</style>
        <div id="login-screen" className="fade-in">
          <div className="login-box">
            <div className="login-brand">
              <div className="brand-arabic">علاجي</div>
              <div className="brand-en">Selagy Platform · Admin Portal</div>
            </div>
            <div className="l-err">{loginError}</div>
            <label className="l-label">Role</label>
            <select className="l-input input-focus-anim" value={selectedRoleInput} onChange={(e) => setSelectedRoleInput(e.target.value)}>
              <option value="super">Super Admin — 3elagy</option>
              <option value="pharmacy">Pharmacy Admin</option>
              <option value="lab">Lab Admin</option>
              <option value="blood">Blood Bank Admin</option>
            </select>
            <label className="l-label">Password</label>
            <input 
              type="password" 
              className="l-input input-focus-anim" 
              placeholder="Enter password"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
            />
            <button className="l-btn active-press-anim" onClick={handleLogin}>Sign in</button>
            <div className="creds-box">
              <div className="creds-head">Demo credentials</div>
              <div className="cred-row"><span className="cred-role">Super Admin</span><span className="cred-pass">super2024</span></div>
              <div className="cred-row"><span className="cred-role">Pharmacy Admin</span><span className="cred-pass">pharma2024</span></div>
              <div className="cred-row"><span className="cred-role">Lab Admin</span><span className="cred-pass">lab2024</span></div>
              <div className="cred-row"><span className="cred-role">Blood Bank Admin</span><span className="cred-pass">blood2024</span></div>
            </div>
          </div>
        </div>
      </>
    );
  }

  const roleConfig = ROLES[currentRole];
  const pendingCount = currentRole === 'super' ? 18 : currentRole === 'pharmacy' ? 5 : 3;

  const navigationDefinition = {
    super: [
      { p: 'dashboard', icon: 'layout-dashboard', label: 'Dashboard' },
      { p: 'pharmacies', icon: 'building-store', label: 'Pharmacies', n: 7 },
      { p: 'blood', icon: 'droplet', label: 'Blood Banks', n: 8 },
      { p: 'labs', icon: 'flask', label: 'Laboratories', n: 8 },
      { p: 'profile-requests', icon: 'user-check', label: 'Profile Requests', n: profileRequests.filter(x => x.st === 'Pending').length },
      { p: 'feedback', icon: 'message-circle', label: 'Customer Feedback' },
      { p: 'settings', icon: 'settings', label: 'Settings' }
    ],
    pharmacy: [
      { p: 'dashboard', icon: 'layout-dashboard', label: 'Dashboard' },
      { p: 'med-requests', icon: 'pill', label: 'Medication Requests', n: medRequests.filter(x => x.st === 'Pending').length },
      { p: 'stock', icon: 'archive', label: 'Medicine Stock' },
      { p: 'settings', icon: 'settings', label: 'Settings' }
    ],
    lab: [
      { p: 'dashboard', icon: 'layout-dashboard', label: 'Dashboard' },
      { p: 'lab-bookings', icon: 'flask', label: 'Lab Bookings', n: labBookings.filter(x => x.st === 'Pending').length },
      { p: 'schedule', icon: 'calendar-time', label: 'Schedule & Slots' },
      { p: 'settings', icon: 'settings', label: 'Settings' }
    ],
    blood: [
      { p: 'dashboard', icon: 'layout-dashboard', label: 'Dashboard' },
      { p: 'blood-requests', icon: 'droplet', label: 'Blood Requests', n: bloodRequests.filter(x => x.st === 'Pending').length },
      { p: 'donations', icon: 'heart', label: 'Donation Requests' },
      { p: 'inventory', icon: 'archive', label: 'Blood Inventory' },
      { p: 'settings', icon: 'settings', label: 'Settings' }
    ]
  }[currentRole];

  const meta = PAGE_META[currentPage] || { title: 'Dashboard', sub: '' };

  return (
    <>
      <style>{LOCAL_EMBED_CSS}</style>
      <div id="app" className="fade-in">
        {/* ─── SIDEBAR ─── */}
        <div className="sidebar">
          <div className="sb-brand">
            <div className="sb-arabic">علاجي</div>
            <div className="sb-en">Selagy Platform</div>
          </div>
          <div className="sb-user">
            <div className={`sb-avatar ${roleConfig.av}`}>{roleConfig.abbr}</div>
            <div>
              <div className="sb-uname">{roleConfig.label}</div>
              <div className="sb-uid">ID: {currentRole.toUpperCase()}-001</div>
            </div>
          </div>
          <div className="sb-nav">
            {navigationDefinition.map((n, i) => (
              <div 
                className={`nav-item tab-hover-anim ${currentPage === n.p ? 'active' : ''}`} 
                key={i} 
                onClick={() => setCurrentPage(n.p)}
              >
                <i className={`ti ti-${n.icon}`} aria-hidden="true"></i>
                <span className="nav-lbl-txt">{n.label}</span>
                {n.n ? <span className="nav-badge pulse-anim">{n.n}</span> : null}
              </div>
            ))}
          </div>
          <div className="sb-bottom">
            <button className="logout active-press-anim" onClick={handleLogout}>
              <i className="ti ti-logout" aria-hidden="true"></i>Logout
            </button>
          </div>
        </div>

        {/* ─── WORKSPACE CONTENT AREA ─── */}
        <div className="main-area">
          <div className="topbar">
            <div className="tb-left">
              <div className="tb-title">{meta.title}</div>
              <div className="tb-sub">{meta.sub}</div>
            </div>
            <div className="tb-right">
              <span className="pill-pend alert-shake">
                <i className="ti ti-clock" style={{ fontSize: '11px', verticalAlign: '-1px' }} aria-hidden="true"></i> {pendingCount} pending
              </span>
              <div className="online-row">
                <div className="dot-green glow-dot"></div>{roleConfig.label}
              </div>
            </div>
          </div>

          <div className="content">
            {currentPage === 'settings' && (
              <div className="sec-card fade-in">
                <div className="sec-head">
                  <div>
                    <div className="sec-title">Settings</div>
                    <div className="sec-desc">Preferences and account configuration</div>
                  </div>
                </div>
                <div style={{ padding: '1.5rem 1.25rem', color: 'var(--text-hint)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <i className="ti ti-settings rotate-hover" style={{ fontSize: '18px' }} aria-hidden="true"></i>Settings panel coming soon
                </div>
              </div>
            )}

            {/* SUPER ADMIN ROUTER BLOCKS */}
            {currentRole === 'super' && (
              <>
                {currentPage === 'dashboard' && (
                  <>
                    <div className="stats-row">
                      {renderStatCard('users', 'ic-blue', 'Total Users', '2,847', '↑ +12.5% this month', '')}
                      {renderStatCard('building-store', 'ic-purple', 'Total Pharmacies', '45', '↑ +5.2%', '')}
                      {renderStatCard('droplet', 'ic-red', 'Blood Requests', '128', '↑ +8.1%', '')}
                      {renderStatCard('flask', 'ic-teal', 'Lab Bookings', '312', '↑ +15.3%', '')}
                    </div>
                    <div className="two-col">
                      <div className="sec-card">
                        <div className="sec-head"><div className="sec-title">Pending Actions</div><span className="badge ba">18 total</span></div>
                        <div className="list-row slide-up-item">
                          <div className="lr-left"><div className="lr-name">Ahmed Sami</div><div className="lr-sub">Medication · Amoxicillin 500mg</div></div>
                          <div className="act-row">
                            <button className="btn btn-ok btn-sm" onClick={() => updateMedStatus(1, 'Approved', 'Medication request approved')}><i className="ti ti-check" aria-hidden="true"></i></button>
                            <button className="btn btn-no btn-sm" onClick={() => updateMedStatus(1, 'Rejected', 'Medication request rejected')}><i className="ti ti-x" aria-hidden="true"></i></button>
                          </div>
                        </div>
                        <div className="list-row slide-up-item">
                          <div className="lr-left"><div className="lr-name">Omar Nour</div><div className="lr-sub">Medication · Ibuprofen 400mg</div></div>
                          <div className="act-row">
                            <button className="btn btn-ok btn-sm" onClick={() => updateMedStatus(3, 'Approved', 'Medication request approved')}><i className="ti ti-check" aria-hidden="true"></i></button>
                            <button className="btn btn-no btn-sm" onClick={() => updateMedStatus(3, 'Rejected', 'Medication request rejected')}><i className="ti ti-x" aria-hidden="true"></i></button>
                          </div>
                        </div>
                        <div className="list-row slide-up-item">
                          <div className="lr-left"><div className="lr-name">Mariam Tarek</div><div className="lr-sub">Profile · Phone number change</div></div>
                          <div className="act-row">
                            <button className="btn btn-ok btn-sm" onClick={() => updateProfileStatus(1, 'Approved', 'Profile update approved')}><i className="ti ti-check" aria-hidden="true"></i></button>
                            <button className="btn btn-no btn-sm" onClick={() => updateProfileStatus(1, 'Rejected', 'Profile update rejected')}><i className="ti ti-x" aria-hidden="true"></i></button>
                          </div>
                        </div>
                      </div>
                      <div className="sec-card">
                        <div className="sec-head"><div className="sec-title">Recent Feedback</div></div>
                        {FEEDBACK.slice(0, 3).map((f, i) => (
                          <div className="fb-item slide-up-item" key={i}>
                            <div className="fb-top">
                              <span className="fb-stars">{'★'.repeat(f.rating)}{'☆'.repeat(5 - f.rating)}</span>
                              <span className="badge bb">{f.service}</span>
                            </div>
                            <div className="fb-text">{f.text.slice(0, 75)}…</div>
                            <div className="fb-meta">{f.user} · {f.time}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="sec-card">
                      <div className="sec-head"><div className="sec-title">Blood Type Inventory Overview</div></div>
                      <div style={{ padding: '.75rem 1.25rem .5rem' }}>
                        {BLOOD_INV.map((b, i) => {
                          const col = b.p < 15 ? 'pf-red' : b.p < 40 ? 'pf-amber' : 'pf-blue';
                          return (
                            <div className="prog-row" key={i}>
                              <div className="prog-label"><span>{b.tp}</span><span style={{ fontWeight: 600 }}>{b.u} units ({b.p}%)</span></div>
                              <div className="prog-track"><div className={`prog-fill width-grow-anim ${col}`} style={{ width: `${b.p}%` }}></div></div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}

                {currentPage === 'pharmacies' && (
                  <div className="sec-card fade-in">
                    <div className="sec-head">
                      <div className="tabs">
                        <div className={`tab tab-accent-anim ${tabsState.pharm === 'med' ? 'active' : ''}`} onClick={() => setTabsState(p => ({ ...p, pharm: 'med' }))}>
                          Medication Requests <span className="t-badge">{medRequests.filter(r => r.st === 'Pending').length}</span>
                        </div>
                        <div className={`tab tab-accent-anim ${tabsState.pharm === 'dir' ? 'active' : ''}`} onClick={() => setTabsState(p => ({ ...p, pharm: 'dir' }))}>
                          Pharmacy Directory
                        </div>
                      </div>
                      <div className="act-row">
                        <button className="btn btn-ghost btn-sm" onClick={() => triggerToast('Exporting pharmacy records...')}><i className="ti ti-download" aria-hidden="true"></i> Export</button>
                        <button className="btn btn-primary btn-sm" onClick={() => triggerToast('Opening add pharmacy widget...')}><i className="ti ti-plus" aria-hidden="true"></i> Add Pharmacy</button>
                      </div>
                    </div>
                    {tabsState.pharm === 'med' ? renderMedicationTable(true) : (
                      <div className="tbl-scroll fade-in">
                        <table>
                          <thead><tr><th>Name</th><th>Location</th><th>Status</th><th>Revenue</th><th>Rating</th></tr></thead>
                          <tbody>
                            <tr className="row-item"><td className="td-name">Cairo Central</td><td>Cairo</td><td><span className="badge bg">Active</span></td><td>EGP 340k</td><td>4.7 ★</td></tr>
                            <tr className="row-item"><td className="td-name">Alexandria SeaCare</td><td>Alexandria</td><td><span className="badge bg">Active</span></td><td>EGP 210k</td><td>4.5 ★</td></tr>
                            <tr className="row-item"><td className="td-name">Heliopolis MedPlus</td><td>Heliopolis</td><td><span className="badge ba">Pending</span></td><td>—</td><td>—</td></tr>
                            <tr className="row-item"><td className="td-name">Maadi Family Pharmacy</td><td>Maadi</td><td><span className="badge br">Suspended</span></td><td>EGP 80k</td><td>3.2 ★</td></tr>
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                )}

                {currentPage === 'blood' && (
                  <div className="sec-card fade-in">
                    <div className="sec-head">
                      <div className="tabs">
                        <div className={`tab tab-accent-anim ${tabsState.blood === 'req' ? 'active' : ''}`} onClick={() => setTabsState(p => ({ ...p, blood: 'req' }))}>
                          Blood Requests <span className="t-badge">{bloodRequests.filter(r => r.st === 'Pending').length}</span>
                        </div>
                        <div className={`tab tab-accent-anim ${tabsState.blood === 'don' ? 'active' : ''}`} onClick={() => setTabsState(p => ({ ...p, blood: 'don' }))}>Donations</div>
                        <div className={`tab tab-accent-anim ${tabsState.blood === 'inv' ? 'active' : ''}`} onClick={() => setTabsState(p => ({ ...p, blood: 'inv' }))}>Inventory</div>
                      </div>
                      <button className="btn btn-primary btn-sm alert-shake-loop" onClick={() => triggerToast('Broadcast Emergency Alert Dispatched!')}><i className="ti ti-bell" aria-hidden="true"></i> Send Alert</button>
                    </div>
                    {tabsState.blood === 'req' ? renderBloodRequestsTable() : tabsState.blood === 'don' ? (
                      <div className="tbl-scroll fade-in">
                        <table>
                          <thead><tr><th>Donor</th><th>Blood Type</th><th>Date</th><th>Status</th><th>Contact</th></tr></thead>
                          <tbody>
                            {DONATIONS.map(r => (
                              <tr key={r.id} className="row-item">
                                <td className="td-name">{r.donor}</td>
                                <td><span className="badge br">{r.type}</span></td>
                                <td>{r.date}</td>
                                <td>{getBadgeElement(r.st)}</td>
                                <td><button className="btn btn-ghost btn-sm" onClick={() => triggerToast(`Calling ${r.donor} — ${r.phone}`)}><i className="ti ti-phone" aria-hidden="true"></i> Contact</button></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : renderBloodInventoryGrid()}
                  </div>
                )}

                {currentPage === 'labs' && (
                  <div className="sec-card fade-in">
                    <div className="sec-head">
                      <div className="tabs">
                        <div className={`tab tab-accent-anim ${tabsState.lab === 'book' ? 'active' : ''}`} onClick={() => setTabsState(p => ({ ...p, lab: 'book' }))}>
                          Booking Requests <span className="t-badge">{labBookings.filter(r => r.st === 'Pending').length}</span>
                        </div>
                        <div className={`tab tab-accent-anim ${tabsState.lab === 'dir' ? 'active' : ''}`} onClick={() => setTabsState(p => ({ ...p, lab: 'dir' }))}>Lab Directory</div>
                      </div>
                      <div className="act-row">
                        <button className="btn btn-ghost btn-sm" onClick={() => triggerToast('Exporting diagnostics metrics...')}><i className="ti ti-download" aria-hidden="true"></i> Export</button>
                        <button className="btn btn-primary btn-sm" onClick={() => triggerToast('Opening setup new facility panel...')}><i className="ti ti-plus" aria-hidden="true"></i> Add Lab</button>
                      </div>
                    </div>
                    {tabsState.lab === 'book' ? renderLabTable() : (
                      <div className="tbl-scroll fade-in">
                        <table>
                          <thead><tr><th>Lab</th><th>Location</th><th>Tests</th><th>Pending</th><th>Status</th></tr></thead>
                          <tbody>
                            <tr className="row-item"><td className="td-name">BioAnalysis Cairo</td><td>Cairo</td><td>1,240</td><td><span className="badge ba">18</span></td><td><span className="badge bg">Active</span></td></tr>
                            <tr className="row-item"><td className="td-name">Heliopolis DiagLab</td><td>Heliopolis</td><td>876</td><td><span className="badge ba">9</span></td><td><span className="badge bg">Active</span></td></tr>
                            <tr className="row-item"><td className="td-name">Giza GenomicsLab</td><td>Giza</td><td>432</td><td><span className="badge ba">5</span></td><td><span className="badge bg">Active</span></td></tr>
                            <tr className="row-item"><td className="td-name">Alexandria PathLab</td><td>Alexandria</td><td>1,560</td><td><span className="badge ba">22</span></td><td><span className="badge bg">Active</span></td></tr>
                            <tr className="row-item"><td className="td-name">Maadi Quick Diagnostics</td><td>Maadi</td><td>210</td><td><span className="badge ba">3</span></td><td><span className="badge br">Suspended</span></td></tr>
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                )}

                {currentPage === 'profile-requests' && (
                  <div className="sec-card fade-in">
                    <div className="sec-head"><div className="sec-title">Patient Profile Update Requests</div><span className="badge ba">{profileRequests.filter(r => r.st === 'Pending').length} pending</span></div>
                    {profileRequests.map(r => (
                      <div className="pr-item slide-up-item" key={r.id}>
                        <div className="pr-av">{r.av}</div>
                        <div className="pr-info">
                          <div className="pr-name">{r.user} <span style={{ fontWeight: 400, color: 'var(--text-hint)' }}>— {r.field}</span></div>
                          <div className="pr-change"><span className="pr-old">{r.old}</span><i className="ti ti-arrow-right" style={{ fontSize: '12px', verticalAlign: '-1px', color: 'var(--text-hint)' }} aria-hidden="true"></i> <span className="pr-new">{r.nw}</span></div>
                          <div className="pr-time">{r.time}</div>
                        </div>
                        <div className="act-row">
                          {r.st === 'Pending' ? (
                            <>
                              <button className="btn btn-ok btn-sm" onClick={() => updateProfileStatus(r.id, 'Approved', 'Profile update approved')}><i className="ti ti-check" aria-hidden="true"></i> Approve</button>
                              <button className="btn btn-no btn-sm" onClick={() => updateProfileStatus(r.id, 'Rejected', 'Profile update rejected')}><i className="ti ti-x" aria-hidden="true"></i> Reject</button>
                            </>
                          ) : getBadgeElement(r.st)}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {currentPage === 'feedback' && (
                  <>
                    <div className="stats-row">
                      {renderStatCard('star', 'ic-amber', 'Average Rating', '4.3 / 5', '')}
                      {renderStatCard('message-circle', 'ic-blue', 'Total Reviews', FEEDBACK.length, '')}
                      {renderStatCard('thumb-up', 'ic-green', 'Positive (4–5★)', FEEDBACK.filter(f => f.rating >= 4).length, '')}
                      {renderStatCard('thumb-down', 'ic-red', 'Critical (1–2★)', FEEDBACK.filter(f => f.rating <= 2).length, '')}
                    </div>
                    <div className="sec-card fade-in">
                      <div className="sec-head"><div className="sec-title">All Customer Feedback</div></div>
                      {FEEDBACK.map((f, i) => (
                        <div className="fb-item slide-up-item" key={i}>
                          <div className="fb-top">
                            <div className="pr-av" style={{ width: '30px', height: '30px', fontSize: '10px' }}>{f.user.split(' ').map(w => w[0]).join('')}</div>
                            <strong style={{ fontSize: '13px', color: 'var(--text-primary)' }}>{f.user}</strong>
                            <span className="fb-stars">{'★'.repeat(f.rating)}{'☆'.repeat(5 - f.rating)}</span>
                            <span className="badge bb">{f.service}</span>
                          </div>
                          <div className="fb-text">{f.text}</div>
                          <div className="fb-meta">{f.time}</div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </>
            )}

            {/* PHARMACY ADMIN ROUTER BLOCKS */}
            {currentRole === 'pharmacy' && (
              <>
                {currentPage === 'dashboard' && (
                  <>
                    <div className="stats-row">
                      {renderStatCard('building-store', 'ic-blue', 'Total Pharmacies', '45', '↑ +5.2%', '')}
                      {renderStatCard('check', 'ic-green', 'Active', '38', '')}
                      {renderStatCard('x', 'ic-red', 'Suspended', '4', '')}
                      {renderStatCard('clock', 'ic-amber', 'Pending Review', '2', '')}
                      {renderStatCard('currency-dollar', 'ic-purple', 'Revenue (Month)', 'EGP 1.2M', '')}
                      {renderStatCard('star', 'ic-teal', 'Avg Rating', '4.6 ★', '')}
                    </div>
                    <div className="sec-card">
                      <div className="sec-head"><div className="sec-title">Medication Requests — Today</div><span className="badge ba">{medRequests.filter(r => r.st === 'Pending').length} pending</span></div>
                      {renderMedicationTable(false)}
                    </div>
                  </>
                )}
                {currentPage === 'med-requests' && (
                  <div className="sec-card">
                    <div className="sec-head"><div className="sec-title">Medication Requests — Today</div><span className="badge ba">{medRequests.filter(r => r.st === 'Pending').length} pending</span></div>
                    {renderMedicationTable(false)}
                  </div>
                )}
                {currentPage === 'stock' && (
                  <div className="sec-card fade-in">
                    <div className="sec-head">
                      <div className="sec-title">Medicine Stock Levels</div>
                      <div style={{ display: 'flex', gap: '8px' }}><span className="badge bg">In Stock</span><span className="badge ba">Low (≤50)</span><span className="badge br">Critical (≤15)</span></div>
                    </div>
                    <div className="stock-grid">
                      {STOCK.map((s, idx) => {
                        const cls = s.lv === 'ok' ? 'sk-ok' : s.lv === 'low' ? 'sk-low' : 'sk-crit';
                        const lbl = s.lv === 'ok' ? 'In stock' : s.lv === 'low' ? 'Low stock' : 'Critical';
                        return (
                          <div className="stock-card card-scale-hover" key={idx}>
                            <div className="stock-name">{s.name}</div>
                            <div className={`stock-qty ${cls}`}>{s.qty}</div>
                            <div className={`stock-label ${cls}`}>{lbl}</div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </>
            )}

            {/* LABORATORY ADMIN ROUTER BLOCKS */}
            {currentRole === 'lab' && (
              <>
                {currentPage === 'dashboard' && (
                  <>
                    <div className="stats-row">
                      {renderStatCard('flask', 'ic-teal', 'Total Labs', '18', '')}
                      {renderStatCard('report', 'ic-blue', 'Tests This Month', '4,318', '↑ +15.3%', '')}
                      {renderStatCard('clock', 'ic-amber', 'Pending Results', '57', '')}
                      {renderStatCard('shield-check', 'ic-green', 'Accredited Labs', '14', '')}
                      {renderStatCard('currency-dollar', 'ic-purple', 'Revenue (Month)', 'EGP 125k', '')}
                      {renderStatCard('hourglass', 'ic-red', 'Avg Turnaround', '4.2 hrs', '')}
                    </div>
                    <div className="two-col">
                      <div className="sec-card">
                        <div className="sec-head"><div className="sec-title">Most Common Tests</div></div>
                        <div style={{ padding: '.75rem 1.25rem .5rem' }}>
                          {[
                            ['Complete Blood Count', 78], ['Liver Function', 53], ['Kidney Panel', 42],
                            ['Thyroid TSH/T4', 33], ['HbA1c Diabetes', 27], ['Lipid Profile', 24]
                          ].map(([t, p], idx) => (
                            <div className="prog-row" key={idx}>
                              <div className="prog-label"><span>{t}</span><span style={{ fontWeight: 600 }}>{p}%</span></div>
                              <div className="prog-track"><div className="prog-fill pf-blue width-grow-anim" style={{ width: `${p}%` }}></div></div>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="sec-card">
                        <div className="sec-head"><div className="sec-title">Lab Directory Snapshot</div></div>
                        {[
                          { n: 'BioAnalysis Cairo', loc: 'Cairo', p: 18, s: 'Active' },
                          { n: 'Heliopolis DiagLab', loc: 'Heliopolis', p: 9, s: 'Active' },
                          { n: 'Giza GenomicsLab', loc: 'Giza', p: 5, s: 'Active' },
                          { n: 'Alexandria PathLab', loc: 'Alexandria', p: 22, s: 'Active' },
                          { n: 'Maadi Quick Diagnostics', loc: 'Maadi', p: 3, s: 'Suspended' }
                        ].map((l, idx) => (
                          <div className="list-row slide-up-item" key={idx}>
                            <div className="lr-left"><div className="lr-name">{l.n}</div><div className="lr-sub">{l.loc}</div></div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><span className="badge ba">{l.p} pending</span>{getBadgeElement(l.s)}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}
                {currentPage === 'lab-bookings' && (
                  <div className="sec-card">
                    <div className="sec-head"><div className="sec-title">Lab Booking Requests</div><span className="badge ba">{labBookings.filter(r => r.st === 'Pending').length} pending</span></div>
                    {renderLabTable()}
                  </div>
                )}
                {currentPage === 'schedule' && (
                  <>
                    <div className="sec-card fade-in">
                      <div className="sec-head">
                        <div className="sec-title">Today's Time Slot Availability</div>
                        <div style={{ display: 'flex', gap: '8px' }}><span className="badge bg">Available</span><span className="badge ba">Moderate</span><span className="badge br">Busy</span></div>
                      </div>
                      {SCHED.map((s, i) => {
                        const cl = s.busy >= 70 ? 'sf-busy' : s.busy >= 40 ? 'sf-mod' : 'sf-free';
                        const lbl = s.busy >= 70 ? 'Busy' : s.busy >= 40 ? 'Moderate' : 'Available';
                        const bc = s.busy >= 70 ? 'br' : s.busy >= 40 ? 'ba' : 'bg';
                        return (
                          <div className="sched-row slide-up-item" key={i}>
                            <div className="sched-time">{s.t}</div>
                            <div className="sched-track"><div className={`sched-fill width-grow-anim ${cl}`} style={{ width: `${s.busy}%` }}></div></div>
                            <div className="sched-tag"><span className={`badge ${bc}`}>{lbl}</span></div>
                          </div>
                        );
                      })}
                    </div>
                    <div className="sec-card fade-in" style={{ marginTop: 0 }}>
                      <div className="sec-head"><div className="sec-title">Book a Slot</div></div>
                      <div style={{ padding: '1rem 1.25rem', display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
                        <div style={{ flex: 1, minWidth: '130px' }}><label className="l-label" style={{ fontSize: '11px' }}>Patient name</label><input className="l-input input-focus-anim" style={{ margin: 0 }} placeholder="e.g. Ahmed Sami"/></div>
                        <div style={{ flex: 1, minWidth: '130px' }}><label className="l-label" style={{ fontSize: '11px' }}>Test type</label><input className="l-input input-focus-anim" style={{ margin: 0 }} placeholder="e.g. CBC"/></div>
                        <div style={{ flex: 1, minWidth: '100px' }}>
                          <label className="l-label" style={{ fontSize: '11px' }}>Time slot</label>
                          <select className="l-input input-focus-anim" style={{ margin: 0 }}>
                            {SCHED.filter(s => s.busy < 70).map((s, i) => <option key={i}>{s.t}</option>)}
                          </select>
                        </div>
                        <button className="btn btn-primary active-press-anim" onClick={() => triggerToast('Slot booked successfully!')}><i className="ti ti-check" aria-hidden="true"></i> Book</button>
                      </div>
                    </div>
                  </>
                )}
              </>
            )}

            {/* BLOOD BANK ADMIN ROUTER BLOCKS */}
            {currentRole === 'blood' && (
              <>
                {currentPage === 'dashboard' && (
                  <>
                    <div className="stats-row">
                      {renderStatCard('building-hospital', 'ic-blue', 'Total Blood Banks', '12', '↑ +2 this month', '')}
                      {renderStatCard('droplet', 'ic-red', 'Total Units Stored', '1,397', '')}
                      {renderStatCard('heart', 'ic-green', 'Donations Today', '175', '')}
                      {renderStatCard('activity', 'ic-blue', 'Requests Today', '115', '')}
                      {renderStatCard('alert-triangle', 'ic-red', 'Critical Banks', '1', '')}
                      {renderStatCard('chart-bar', 'ic-teal', 'Fulfillment Rate', '88.4%', '')}
                    </div>
                    <div className="two-col">
                      <div className="sec-card">
                        <div className="sec-head"><div className="sec-title">Blood Type Inventory</div></div>
                        <div style={{ padding: '.6rem 1.25rem .5rem' }}>
                          {BLOOD_INV.map((b, i) => {
                            const cl = b.p < 15 ? 'pf-red' : b.p < 40 ? 'pf-amber' : 'pf-blue';
                            return (
                              <div className="prog-row" key={i}>
                                <div className="prog-label"><span style={{ fontWeight: 500 }}>{b.tp}</span><span style={{ fontWeight: 600 }}>{b.u} units ({b.p}%)</span></div>
                                <div className="prog-track"><div className={`prog-fill width-grow-anim ${cl}`} style={{ width: `${b.p}%` }}></div></div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                      <div className="sec-card">
                        <div className="sec-head"><div className="sec-title">Blood Banks Status</div></div>
                        {[
                          { n: 'Cairo Blood Center', loc: 'Cairo · Cap 500', s: 'Active' },
                          { n: 'Ain Shams Blood Bank', loc: 'Heliopolis · Cap 300', s: 'Active' },
                          { n: 'Giza Regional Blood Hub', loc: 'Giza · Cap 400', s: 'Critical' },
                          { n: 'Alexandria Blood Center', loc: 'Alexandria · Cap 600', s: 'Active' },
                          { n: 'Maadi Medical Blood Unit', loc: 'Maadi · Cap 250', s: 'Active' }
                        ].map((b, i) => (
                          <div className="list-row slide-up-item" key={i}>
                            <div className="lr-left"><div className="lr-name">{b.n}</div><div className="lr-sub">{b.loc}</div></div>
                            {getBadgeElement(b.s)}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="sec-card"><div className="sec-head"><div className="sec-title">Blood Requests</div></div>{renderBloodRequestsTable()}</div>
                  </>
                )}
                {currentPage === 'blood-requests' && (
                  <div className="sec-card">
                    <div className="sec-head"><div className="sec-title">Blood Requests</div><span className="badge ba">{bloodRequests.filter(r => r.st === 'Pending').length} pending</span></div>
                    {renderBloodRequestsTable()}
                  </div>
                )}
                {currentPage === 'donations' && (
                  <div className="sec-card fade-in">
                    <div className="sec-head"><div className="sec-title">Donation Requests</div></div>
                    <div className="tbl-scroll">
                      <table>
                        <thead><tr><th>Donor</th><th>Blood Type</th><th>Date</th><th>Status</th><th>Contact</th></tr></thead>
                        <tbody>
                          {DONATIONS.map(r => (
                            <tr key={r.id} className="row-item">
                              <td className="td-name">{r.donor}</td>
                              <td><span className="badge br">{r.type}</span></td>
                              <td>{r.date}</td>
                              <td>{getBadgeElement(r.st)}</td>
                              <td><button className="btn btn-ghost btn-sm" onClick={() => triggerToast(`Calling ${r.donor} — ${r.phone}`)}><i className="ti ti-phone" aria-hidden="true"></i> Contact</button></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
                {currentPage === 'inventory' && (
                  <>
                    <div className="sec-card fade-in">
                      <div className="sec-head">
                        <div className="sec-title">Blood Type Inventory</div>
                        <div style={{ display: 'flex', gap: '8px' }}><span className="badge bg">Adequate (&gt;=40%)</span><span className="badge ba">Low (15–39%)</span><span className="badge br">Critical (&lt;15%)</span></div>
                      </div>
                      {renderBloodInventoryGrid()}
                    </div>
                    <div className="sec-card fade-in" style={{ marginTop: 0 }}>
                      <div className="sec-head"><div className="sec-title">Detailed Levels</div></div>
                      <div style={{ padding: '.6rem 1.25rem .5rem' }}>
                        {BLOOD_INV.map((b, i) => {
                          const cl = b.p < 15 ? 'pf-red' : b.p < 40 ? 'pf-amber' : 'pf-blue';
                          return (
                            <div className="prog-row" key={i}>
                              <div className="prog-label"><span style={{ fontWeight: 500 }}>{b.tp}</span><span>{b.u} units · {b.p}%</span></div>
                              <div className="prog-track"><div className={`prog-fill width-grow-anim ${cl}`} style={{ width: `${b.p}%` }}></div></div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}
              </>
            )}
          </div>
        </div>

        {/* ─── NOTIFICATION TOAST ─── */}
        <div className={`toast ${toastConfig.visible ? 'toast-show-anim' : 'hide'}`}>
          <i className="ti ti-check" aria-hidden="true"></i>
          <span>{toastConfig.message}</span>
        </div>
      </div>
    </>
  );
}

// ─── INTEGRATED ENHANCED LAYOUT CSS STYLES WITH ANIMATIONS ───
const LOCAL_EMBED_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap');

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

:root {
  --sidebar-bg: #1e3a5f;
  --sidebar-hover: rgba(255, 255, 255, 0.08);
  --sidebar-active: rgba(255, 255, 255, 0.13);
  --accent: #3b82f6;
  --accent-light: #eff6ff;
  --accent-mid: #bfdbfe;
  --page-bg: #f0f4f8;
  --card-bg: #ffffff;
  --border: #e2e8f0;
  --text-primary: #1e293b;
  --text-secondary: #64748b;
  --text-hint: #94a3b8;
  --green: #16a34a; --green-l: #f0fdf4; --green-m: #bbf7d0;
  --red: #dc2626; --red-l: #fef2f2; --red-m: #fecaca;
  --amber: #d97706; --amber-l: #fffbeb; --amber-m: #fde68a;
  --purple: #7c3aed; --purple-l: #f5f3ff;
  --teal: #0d9488; --teal-l: #f0fdfa;
  --icon-bg-blue: #dbeafe;
  --icon-blue: #1d4ed8;
  --font: 'Inter', sans-serif;
  --font-ar: 'Cairo', sans-serif;
  --r-sm: 6px; --r-md: 10px; --r-lg: 14px;
}

body {
  font-family: var(--font);
  background: var(--page-bg);
  color: var(--text-primary);
  min-height: 600px;
  font-size: 13px;
  line-height: 1.5;
}

/* ─── ANIMATION KEYFRAMES ─── */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes pulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.08); }
  100% { transform: scale(1); }
}

@keyframes shakeAlert {
  0%, 100% { transform: translateX(0); }
  20%, 60% { transform: translateX(-2px); }
  40%, 80% { transform: translateX(2px); }
}

@keyframes glowEffect {
  0%, 100% { box-shadow: 0 0 4px var(--green); opacity: 0.8; }
  50% { box-shadow: 0 0 10px var(--green); opacity: 1; }
}

@keyframes toastSlideIn {
  from { opacity: 0; transform: translateY(20px) scale(0.95); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

/* ─── ANIMATION CLASSES ─── */
.fade-in { animation: fadeIn 0.35s ease-out forwards; }
.slide-up-item { animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
.pulse-anim { animation: pulse 2s infinite ease-in-out; }
.alert-shake-loop:hover { animation: shakeAlert 0.4s ease-in-out infinite; }
.alert-shake { animation: shakeAlert 0.6s ease-in-out; }
.glow-dot { animation: glowEffect 2s infinite ease-in-out; }

/* ─── HOVER & INTERACTION EFFECTS ─── */
.scale-hover {
  transition: transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.25s ease;
}
.scale-hover:hover {
  transform: translateY(-3px) scale(1.015);
  box-shadow: 0 6px 16px rgba(0,0,0,0.06);
}

.card-scale-hover {
  transition: all 0.2s ease-in-out;
}
.card-scale-hover:hover {
  transform: scale(1.04);
  border-color: var(--accent);
  background: #ffffff;
  box-shadow: 0 4px 12px rgba(0,0,0,0.04);
}

.tab-hover-anim {
  transition: all 0.2s ease;
}
.tab-hover-anim:hover {
  background: var(--sidebar-hover);
  color: #fff;
  padding-left: 1.45rem;
}
.tab-hover-anim.active {
  padding-left: 1.25rem !important;
}

.tab-accent-anim {
  position: relative;
  transition: all 0.2s ease;
}
.tab-accent-anim::after {
  content: '';
  position: absolute;
  bottom: 0; left: 50%; width: 0; height: 2px;
  background: #fff;
  transition: all 0.25s ease;
}
.tab-accent-anim:hover::after {
  width: 80%;
  left: 10%;
}

.input-focus-anim {
  transition: all 0.2s ease;
}
.input-focus-anim:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.16);
  transform: translateY(-1px);
}

.active-press-anim {
  transition: transform 0.1s ease, opacity 0.15s ease;
}
.active-press-anim:active {
  transform: scale(0.97);
}

.rotate-hover:hover {
  transform: rotate(45deg);
  transition: transform 0.25s ease;
}

/* ─── LOGIN STRUCTURE ─── */
#login-screen {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  width: 100%;
  background: var(--page-bg);
}

.login-box {
  background: #fff;
  border-radius: var(--r-lg);
  border: 1px solid var(--border);
  padding: 2.5rem 2rem;
  width: 380px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.04);
}

.login-brand {
  text-align: center;
  margin-bottom: 1.75rem;
}

.brand-arabic {
  font-family: var(--font-ar);
  font-size: 32px;
  font-weight: 700;
  color: var(--sidebar-bg);
  line-height: 1;
}

.brand-en {
  font-size: 11px;
  letter-spacing: .12em;
  color: var(--text-hint);
  margin-top: 4px;
  text-transform: uppercase;
}

.l-label {
  font-size: 12px;
  font-weight: 500;
  color: var(--text-secondary);
  display: block;
  margin-bottom: 5px;
}

.l-input {
  width: 100%;
  padding: 9px 12px;
  border: 1px solid var(--border);
  border-radius: var(--r-sm);
  font-size: 13px;
  font-family: var(--font);
  outline: none;
  color: var(--text-primary);
  background: #fff;
  margin-bottom: .9rem;
}

.l-btn {
  width: 100%;
  padding: 10px;
  background: var(--sidebar-bg);
  color: #fff;
  border: none;
  border-radius: var(--r-sm);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  font-family: var(--font);
  letter-spacing: .01em;
}
.l-btn:hover { opacity: .92; }

.l-err {
  font-size: 12px;
  color: var(--red);
  text-align: center;
  margin-bottom: .75rem;
  min-height: 16px;
  font-weight: 500;
}

.creds-box {
  margin-top: 1.5rem;
  background: #f8fafc;
  border-radius: var(--r-md);
  border: 1px solid var(--border);
  overflow: hidden;
}

.creds-head {
  padding: .6rem 1rem;
  font-size: 11px;
  font-weight: 600;
  color: var(--text-hint);
  letter-spacing: .06em;
  text-transform: uppercase;
  border-bottom: 1px solid var(--border);
}

.cred-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: .45rem 1rem;
  border-bottom: 1px solid var(--border);
  font-size: 12px;
}
.cred-row:last-child { border: none; }
.cred-role { color: var(--text-secondary); font-weight: 500; }
.cred-pass {
  font-family: monospace;
  background: #e2e8f0;
  border-radius: 4px;
  padding: 2px 7px;
  color: var(--text-primary);
  font-size: 11px;
}

/* ─── APP STRUCTURE LAYOUT ─── */
#app {
  display: flex;
  width: 100%;
  min-height: 100vh;
  position: relative;
}

.sidebar {
  width: 210px;
  background: var(--sidebar-bg);
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
}

.sb-brand { padding: 1.1rem 1.25rem .9rem; border-bottom: 1px solid rgba(255, 255, 255, .1); }
.sb-arabic { font-family: var(--font-ar); font-size: 24px; font-weight: 700; color: #fff; line-height: 1; }
.sb-en { font-size: 10px; letter-spacing: .1em; color: rgba(255, 255, 255, .4); margin-top: 3px; text-transform: uppercase; }

.sb-user {
  padding: .75rem 1.25rem;
  border-bottom: 1px solid rgba(255, 255, 255, .1);
  display: flex;
  align-items: center;
  gap: 10px;
}

.sb-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 700;
  color: #fff;
  flex-shrink: 0;
  font-family: var(--font-ar);
}
.av-s { background: #6d28d9; }
.av-p { background: #0891b2; }
.av-l { background: #0d9488; }
.av-b { background: #dc2626; }

.sb-uname { font-size: 12px; font-weight: 600; color: #fff; line-height: 1.3; }
.sb-uid { font-size: 10px; color: rgba(255, 255, 255, .4); }
.sb-nav { flex: 1; padding: .6rem 0; }

.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: .55rem 1.25rem;
  font-size: 12.5px;
  color: rgba(255, 255, 255, .6);
  cursor: pointer;
  border-left: 3px solid transparent;
}
.nav-item.active { background: var(--sidebar-active); color: #fff; border-left-color: #60a5fa; }
.nav-item i { font-size: 16px; flex-shrink: 0; }

.nav-badge {
  background: #ef4444;
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  padding: 1px 5px;
  border-radius: 10px;
  margin-left: auto;
  min-width: 16px;
  text-align: center;
}

.sb-bottom { padding: .9rem 1.25rem; border-top: 1px solid rgba(255, 255, 255, .1); }
.logout {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: rgba(255, 255, 255, .45);
  cursor: pointer;
  background: none;
  border: none;
  font-family: var(--font);
  transition: color 0.2s ease;
  width: 100%;
}
.logout:hover { color: rgba(255, 255, 255, .85); }

/* ─── CORE LAYOUT PANELS ─── */
.main-area { flex: 1; display: flex; flex-direction: column; min-width: 0; }
.topbar { background: #fff; border-bottom: 1px solid var(--border); padding: .8rem 1.5rem; display: flex; align-items: center; justify-content: space-between; }
.tb-title { font-size: 16px; font-weight: 600; color: var(--text-primary); }
.tb-sub { font-size: 11px; color: var(--text-hint); margin-top: 2px; }
.tb-right { display: flex; align-items: center; gap: 10px; }

.pill-pend { background: var(--amber-l); color: var(--amber); font-size: 11px; font-weight: 600; padding: 3px 10px; border-radius: 20px; border: 1px solid var(--amber-m); }
.online-row { display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--text-secondary); }
.dot-green { width: 7px; height: 7px; border-radius: 50%; background: var(--green); flex-shrink: 0; }
.content { padding: 1.25rem 1.5rem; flex: 1; overflow-y: auto; }

/* ─── CARDS & DATA TABLES ─── */
.stats-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; margin-bottom: 1.25rem; }
.stat-card { background: #fff; border: 1px solid var(--border); border-radius: var(--r-lg); padding: 1rem 1.1rem; }
.stat-icon-wrap { width: 38px; height: 38px; border-radius: var(--r-md); display: flex; align-items: center; justify-content: center; font-size: 18px; margin-bottom: .7rem; }

.ic-blue { background: var(--icon-bg-blue); color: var(--accent); }
.ic-green { background: var(--green-l); color: var(--green); }
.ic-red { background: var(--red-l); color: var(--red); }
.ic-amber { background: var(--amber-l); color: var(--amber); }
.ic-purple { background: var(--purple-l); color: var(--purple); }
.ic-teal { background: var(--teal-l); color: var(--teal); }

.stat-lbl { font-size: 11px; color: var(--text-secondary); margin-bottom: 3px; }
.stat-num { font-size: 22px; font-weight: 600; color: var(--text-primary); line-height: 1; }
.stat-trend { font-size: 11px; color: var(--green); margin-top: 4px; display: flex; align-items: center; gap: 3px; }

.sec-card { background: #fff; border: 1px solid var(--border); border-radius: var(--r-lg); margin-bottom: 1.25rem; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.02); }
.sec-head { padding: .85rem 1.25rem; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
.sec-title { font-size: 13px; font-weight: 600; color: var(--text-primary); }
.sec-desc { font-size: 11px; color: var(--text-hint); margin-top: 1px; }
.two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 1.25rem; }

.tabs { display: flex; gap: 3px; }
.tab { padding: 5px 11px; font-size: 12px; font-weight: 500; border-radius: var(--r-sm); cursor: pointer; color: var(--text-secondary); border: 1px solid transparent; display: flex; align-items: center; gap: 5px; }
.tab:hover { background: #f1f5f9; color: var(--text-primary); }
.tab.active { background: var(--accent); color: #fff; }
.t-badge { font-size: 10px; font-weight: 700; padding: 1px 5px; border-radius: 10px; }
.tab.active .t-badge { background: rgba(255, 255, 255, .25); color: #fff; }
.tab:not(.active) .t-badge { background: var(--accent-light); color: var(--accent); }

.tbl-scroll { overflow-x: auto; }
table { width: 100%; border-collapse: collapse; }
th { padding: .55rem 1rem; text-align: left; font-size: 11px; font-weight: 600; color: var(--text-hint); text-transform: uppercase; border-bottom: 1px solid var(--border); background: #fafbfc; }
td { padding: .65rem 1rem; border-bottom: 1px solid #f1f5f9; color: var(--text-secondary); vertical-align: middle; font-size: 12.5px; transition: background 0.15s ease; }
.row-item:hover td { background: #f8fafc; }
.td-name { font-weight: 500; color: var(--text-primary); }

/* ─── DATA STATUS BADGES ─── */
.badge { display: inline-flex; align-items: center; padding: 2px 8px; border-radius: 20px; font-size: 11px; font-weight: 600; white-space: nowrap; }
.badge.bg { background: var(--green-l); color: #15803d; }
.badge.br { background: var(--red-l); color: #b91c1c; }
.badge.ba { background: var(--amber-l); color: #b45309; }
.badge.bb { background: var(--accent-light); color: #1e40af; }
.badge.bgr { background: #f1f5f9; color: #475569; }
.badge.bp { background: var(--purple-l); color: #6d28d9; }
.badge.bt { background: var(--teal-l); color: #0f766e; }

/* ─── INTERACTIVE BUTTON SETS ─── */
.btn { display: inline-flex; align-items: center; gap: 5px; padding: 5px 11px; border-radius: var(--r-sm); font-size: 12px; font-weight: 500; cursor: pointer; border: 1px solid; transition: all 0.2s ease; font-family: var(--font); }
.btn-primary { background: var(--sidebar-bg); color: #fff; border-color: var(--sidebar-bg); }
.btn-primary:hover { opacity: .88; transform: translateY(-1px); box-shadow: 0 3px 8px rgba(30,58,95,0.15); }
.btn-ok { background: var(--green); color: #fff; border-color: var(--green); }
.btn-ok:hover { opacity: .9; transform: translateY(-1px); box-shadow: 0 3px 8px rgba(22,163,74,0.15); }
.btn-no { background: #fff; color: var(--red); border-color: var(--red-m); }
.btn-no:hover { background: var(--red-l); transform: translateY(-1px); }
.btn-ghost { background: #fff; color: var(--text-secondary); border-color: var(--border); }
.btn-ghost:hover { background: #f8fafc; border-color: var(--text-hint); }
.btn-sm { padding: 3px 9px; font-size: 11px; }
.act-row { display: flex; gap: 5px; }

/* ─── LIST ITEMS & BARS ─── */
.list-row { display: flex; align-items: center; justify-content: space-between; padding: .7rem 1.25rem; border-bottom: 1px solid #f1f5f9; gap: 10px; transition: background 0.15s ease; }
.list-row:hover { background: #fafbfc; }
.lr-left { flex: 1; min-width: 0; }
.lr-name { font-size: 13px; font-weight: 500; color: var(--text-primary); }
.lr-sub { font-size: 11px; color: var(--text-hint); margin-top: 2px; }

.prog-row { padding: .4rem 1.25rem; }
.prog-label { display: flex; justify-content: space-between; font-size: 12px; color: var(--text-secondary); margin-bottom: 4px; }
.prog-track { height: 7px; background: #e2e8f0; border-radius: 4px; overflow: hidden; }
.prog-fill { height: 100%; border-radius: 4px; width: 0; transition: width 0.8s cubic-bezier(0.1, 0.8, 0.2, 1); }
.prog-fill.pf-blue { background: var(--accent); }
.prog-fill.pf-red { background: var(--red); }
.prog-fill.pf-green { background: var(--green); }
.prog-fill.pf-amber { background: var(--amber); }

/* ─── SPECIFIC WORKSPACE PAGES ─── */
.fb-item { padding: .85rem 1.25rem; border-bottom: 1px solid #f1f5f9; }
.fb-top { display: flex; align-items: center; gap: 8px; margin-bottom: 5px; }
.fb-stars { color: #f59e0b; font-size: 13px; letter-spacing: 1px; }
.fb-text { font-size: 12.5px; color: var(--text-secondary); line-height: 1.6; }
.fb-meta { font-size: 11px; color: var(--text-hint); margin-top: 4px; }

.pr-item { display: flex; align-items: flex-start; gap: 12px; padding: .85rem 1.25rem; border-bottom: 1px solid #f1f5f9; }
.pr-av { width: 36px; height: 36px; border-radius: 50%; background: var(--accent-light); color: #1e40af; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; flex-shrink: 0; }
.pr-info { flex: 1; min-width: 0; }
.pr-name { font-size: 13px; font-weight: 500; color: var(--text-primary); }
.pr-change { font-size: 12px; color: var(--text-secondary); margin-top: 3px; }
.pr-old { color: var(--red); text-decoration: line-through; margin-right: 4px; }
.pr-new { color: var(--green); font-weight: 500; }
.pr-time { font-size: 11px; color: var(--text-hint); margin-top: 3px; }

.stock-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 10px; padding: 1rem 1.25rem; }
.stock-card { border: 1px solid var(--border); border-radius: var(--r-md); padding: .85rem; text-align: center; background: #fafbfc; }
.stock-name { font-size: 11.5px; font-weight: 500; color: var(--text-secondary); margin-bottom: .4rem; line-height: 1.3; }
.stock-qty { font-size: 24px; font-weight: 700; line-height: 1; }
.stock-qty.sk-ok { color: var(--green); }
.stock-qty.sk-low { color: var(--amber); }
.stock-qty.sk-crit { color: var(--red); }
.stock-label { font-size: 10px; font-weight: 600; margin-top: 4px; text-transform: uppercase; }
.stock-label.sk-ok { color: var(--green); }
.stock-label.sk-low { color: var(--amber); }
.stock-label.sk-crit { color: var(--red); }

.sched-row { display: flex; align-items: center; gap: 10px; padding: .45rem 1.25rem; border-bottom: 1px solid #f1f5f9; font-size: 12.5px; }
.sched-time { width: 55px; font-weight: 600; color: var(--text-primary); }
.sched-track { flex: 1; height: 8px; background: #e2e8f0; border-radius: 4px; overflow: hidden; }
.sched-fill { height: 100%; border-radius: 4px; }
.sched-fill.sf-busy { background: var(--red); }
.sched-fill.sf-mod { background: var(--amber); }
.sched-fill.sf-free { background: var(--green); }
.sched-tag { width: 75px; text-align: right; }

.bt-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(85px, 1fr)); gap: 8px; padding: 1rem 1.25rem; }
.bt-card { border: 1px solid var(--border); border-radius: var(--r-md); padding: .7rem .6rem; text-align: center; background: #fafbfc; }
.bt-type { font-size: 17px; font-weight: 700; color: var(--text-primary); }
.bt-units { font-size: 10.5px; color: var(--text-hint); margin-top: 2px; }
.bt-pct { font-size: 11px; font-weight: 600; margin-top: 3px; }
.bt-bar { height: 4px; background: #e2e8f0; border-radius: 2px; margin-top: 5px; overflow: hidden; }
.bt-fill { height: 100%; border-radius: 2px; }

/* ─── TOAST NOTIFICATION POPUPS ─── */
.toast {
  position: fixed;
  bottom: 1.25rem;
  right: 1.25rem;
  background: var(--sidebar-bg);
  color: #fff;
  padding: .6rem 1rem;
  border-radius: var(--r-md);
  font-size: 12.5px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 7px;
  box-shadow: 0 4px 20px rgba(0,0,0,.18);
  z-index: 999;
}
.toast.hide { display: none; }
.toast-show-anim { animation: toastSlideIn 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.15) forwards; }
.toast i { font-size: 15px; color: #86efac; }
`;