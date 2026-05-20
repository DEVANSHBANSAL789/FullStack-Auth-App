import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { clearAuthData, getAuthData } from '../services/authService';


const GearIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3"/>
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
  </svg>
);

const CrossIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const SearchIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const LogoutIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
    <polyline points="16 17 21 12 16 7"/>
    <line x1="21" y1="12" x2="9" y2="12"/>
  </svg>
);

const UsersIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const ShieldIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);

const ActivityIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
  </svg>
);

const TrendIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
    <polyline points="17 6 23 6 23 12"/>
  </svg>
);

const BrandIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);


const AVATAR_COLORS = [
  ['#667eea', '#764ba2'],
  ['#f093fb', '#f5576c'],
  ['#4facfe', '#00f2fe'],
  ['#43e97b', '#38f9d7'],
  ['#fa709a', '#fee140'],
  ['#a18cd1', '#fbc2eb'],
  ['#ffecd2', '#fcb69f'],
  ['#ff9a9e', '#fecfef'],
];

const TableAvatar = ({ name, index }) => {
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  const [c1, c2] = AVATAR_COLORS[index % AVATAR_COLORS.length];
  return (
    <div
      className="user-avatar"
      style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
      title={name}
    >
      {initials}
    </div>
  );
};


const USERS_DATA = [
  { id: 1,  name: 'Michael Holz',    email: 'michael@example.com',  dateCreated: '04/10/2013', role: 'Admin',     status: 'Active' },
  { id: 2,  name: 'Paula Wilson',    email: 'paula@example.com',    dateCreated: '05/08/2014', role: 'Publisher', status: 'Active' },
  { id: 3,  name: 'Antonio Moreno',  email: 'antonio@example.com',  dateCreated: '11/05/2015', role: 'Publisher', status: 'Suspended' },
  { id: 4,  name: 'Mary Saveley',    email: 'mary@example.com',     dateCreated: '06/09/2016', role: 'Reviewer',  status: 'Active' },
  { id: 5,  name: 'Martin Sommer',   email: 'martin@example.com',   dateCreated: '12/08/2017', role: 'Moderator', status: 'Inactive' },
  { id: 6,  name: 'Aria Bennett',    email: 'aria@example.com',     dateCreated: '03/14/2018', role: 'User',      status: 'Active' },
  { id: 7,  name: 'Lucas Martinez',  email: 'lucas@example.com',    dateCreated: '07/22/2019', role: 'Publisher', status: 'Active' },
  { id: 8,  name: 'Sophie Turner',   email: 'sophie@example.com',   dateCreated: '09/01/2020', role: 'Reviewer',  status: 'Suspended' },
  { id: 9,  name: 'James Rodriguez', email: 'james@example.com',    dateCreated: '01/17/2021', role: 'Admin',     status: 'Active' },
  { id: 10, name: 'Emily Clark',     email: 'emily@example.com',    dateCreated: '05/30/2022', role: 'Moderator', status: 'Active' },
];

const ROLE_CLASS = {
  Admin:     'role-admin',
  Publisher: 'role-publisher',
  Reviewer:  'role-reviewer',
  Moderator: 'role-moderator',
  User:      'role-user',
};

const STATUS_CLASS = {
  Active:    'status-active',
  Suspended: 'status-suspended',
  Inactive:  'status-inactive',
};

const STATS = [
  { label: 'Total Users',    value: '1,240', change: '+12%', up: true,  Icon: UsersIcon    },
  { label: 'Active Users',   value: '985',   change: '+8%',  up: true,  Icon: ActivityIcon },
  { label: 'Admins',         value: '24',    change: '0%',   up: true,  Icon: ShieldIcon   },
  { label: 'Growth Rate',    value: '18.4%', change: '+3%',  up: true,  Icon: TrendIcon    },
];


const DashboardPage = () => {
  const navigate  = useNavigate();
  const { user }  = getAuthData();
  const [search, setSearch]   = useState('');
  const [page, setPage]       = useState(1);
  const PER_PAGE = 7;

  const handleLogout = () => {
    clearAuthData();
    navigate('/');
  };

  const filtered = USERS_DATA.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase()) ||
    u.role.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated  = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const userName    = user?.name  || 'User';
  const userEmail   = user?.email || '';
  const userInitial = userName.charAt(0).toUpperCase();

  return (
    <div className="dashboard-page">
  
      <nav className="dashboard-nav">
        <div className="nav-brand">
          <div className="nav-brand-icon"><BrandIcon /></div>
          <span className="nav-brand-name">AuthPortal</span>
        </div>

        <div className="nav-right">
          <div className="nav-user-info">
            <div className="nav-user-name">{userName}</div>
            <div className="nav-user-email">{userEmail}</div>
          </div>
          <div className="nav-avatar" title={userName}>{userInitial}</div>
          <button id="logout-btn" className="btn-logout" onClick={handleLogout}>
            <LogoutIcon /> Logout
          </button>
        </div>
      </nav>

     
      <main className="dashboard-content">
        <div className="dashboard-title-row">
          <div>
            <h1 className="dashboard-title">User Management</h1>
            <p className="dashboard-subtitle">Manage and monitor all registered users</p>
          </div>
        </div>

       
        <div className="stats-row">
          {STATS.map(({ label, value, change, up, Icon }) => (
            <div className="stat-card" key={label}>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                <span className="stat-label">{label}</span>
                <span style={{
                  width:36, height:36, borderRadius:10, display:'flex', alignItems:'center',
                  justifyContent:'center', background:'linear-gradient(135deg,#ebf8ff,#bee3f8)',
                  color:'#2b6cb0'
                }}>
                  <Icon />
                </span>
              </div>
              <div className="stat-value">{value}</div>
              <div className={`stat-change ${up ? 'up' : 'down'}`}>
                {up ? '▲' : '▼'} {change} vs last month
              </div>
            </div>
          ))}
        </div>

      
        <div className="table-card">
          <div className="table-card-header">
            <span className="table-card-title">All Users ({filtered.length})</span>
            <div className="table-search">
              <SearchIcon />
              <input
                id="table-search-input"
                type="text"
                placeholder="Search users…"
                value={search}
                onChange={e => { setSearch(e.target.value); setPage(1); }}
              />
            </div>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Date Created</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {paginated.length === 0 ? (
                  <tr>
                    <td colSpan={6} style={{ textAlign:'center', padding:40, color:'#718096' }}>
                      No users found matching your search.
                    </td>
                  </tr>
                ) : (
                  paginated.map((u, i) => (
                    <tr key={u.id}>
                      <td className="table-row-num">{(page - 1) * PER_PAGE + i + 1}</td>

                      <td>
                        <div className="user-cell">
                          <TableAvatar name={u.name} index={u.id - 1} />
                          <div>
                            <div className="user-name">{u.name}</div>
                            <div className="user-email">{u.email}</div>
                          </div>
                        </div>
                      </td>

                      <td className="date-cell">{u.dateCreated}</td>

                      <td>
                        <span className={`role-badge ${ROLE_CLASS[u.role]}`}>
                          {u.role}
                        </span>
                      </td>

                      <td>
                        <div className={`status-cell status-${u.status.toLowerCase()}`}>
                          <span className="status-dot" />
                          {u.status}
                        </div>
                      </td>

                      <td>
                        <div className="action-cell">
                          <button
                            id={`edit-user-${u.id}`}
                            className="action-btn action-btn-edit"
                            title="Edit user"
                            onClick={() => alert(`Edit: ${u.name}`)}
                          >
                            <GearIcon />
                          </button>
                          <button
                            id={`delete-user-${u.id}`}
                            className="action-btn action-btn-delete"
                            title="Remove user"
                            onClick={() => alert(`Remove: ${u.name}`)}
                          >
                            <CrossIcon />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

         
          {totalPages > 1 && (
            <div className="table-pagination">
              <span className="pagination-info">
                Showing {(page - 1) * PER_PAGE + 1}–{Math.min(page * PER_PAGE, filtered.length)} of {filtered.length}
              </span>
              <div className="pagination-buttons">
                <button
                  className="page-btn"
                  disabled={page === 1}
                  onClick={() => setPage(p => p - 1)}
                >
                  ‹
                </button>
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i + 1}
                    id={`page-btn-${i + 1}`}
                    className={`page-btn ${page === i + 1 ? 'active' : ''}`}
                    onClick={() => setPage(i + 1)}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  className="page-btn"
                  disabled={page === totalPages}
                  onClick={() => setPage(p => p + 1)}
                >
                  ›
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
