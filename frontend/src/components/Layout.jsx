import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export default function Layout() {
  const { user, logout } = useAuth(); const navigate = useNavigate();
  const links = user?.role === 'admin'
    ? [['/admin','Overview'],['/admin/employees','Employees'],['/admin/tasks','Tasks'],['/resources','Resources']]
    : [['/','Overview'],['/tasks','My tasks'],['/resources','Resources'],['/assistant','AI assistant']];
  return <div className="app-shell"><aside className="sidebar">
    <div className="brand"><span className="brand-mark">O</span><span>onboardly</span></div>
    <p className="side-label">WORKSPACE</p>
    {links.map(([to,label]) => <NavLink key={to} to={to} end={to === '/'} className={({isActive}) => `nav-link ${isActive?'active':''}`}>{label}</NavLink>)}
    <div className="side-bottom"><div className="avatar">{user?.name?.[0]?.toUpperCase()}</div><div className="user-meta"><strong>{user?.name}</strong><span>{user?.role}</span></div><button className="icon-button" title="Log out" onClick={() => {logout();navigate('/login');}}>↗</button></div>
  </aside><main className="main-area"><header className="topbar"><span>Employee workspace</span><span className="online-dot">● Secure workspace</span></header><div className="page-content"><Outlet /></div></main></div>;
}
