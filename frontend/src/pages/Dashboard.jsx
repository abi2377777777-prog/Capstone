import { useEffect,useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import ProgressBar from '../components/ProgressBar';
export default function Dashboard() {
  const {user}=useAuth();const [summary,setSummary]=useState({total:0,completed:0,pending:0,percentage:0});const [tasks,setTasks]=useState([]);
  useEffect(()=>{Promise.all([api.get('/progress/me'),api.get('/tasks')]).then(([p,t])=>{setSummary(p.data);setTasks(t.data.slice(0,4));}).catch(()=>{});},[]);
  return <><div className="welcome-row"><div><p className="eyebrow">YOUR OVERVIEW</p><h1>Welcome back, {user?.name?.split(' ')[0]} 👋</h1><p className="muted">Here’s your onboarding progress at a glance.</p></div><div className="date-chip">✦ &nbsp; Your first steps matter</div></div>
    <div className="stats-grid"><div className="stat-card"><span>Total tasks</span><strong>{summary.total}</strong><small>Assigned to you</small></div><div className="stat-card"><span>Completed</span><strong>{summary.completed}</strong><small>Great progress</small></div><div className="stat-card"><span>Pending</span><strong>{summary.pending}</strong><small>Still to complete</small></div><div className="stat-card highlight"><span>Completion</span><strong>{summary.percentage}%</strong><ProgressBar value={summary.percentage}/></div></div>
    <div className="content-grid"><section className="panel"><div className="panel-heading"><div><h2>Getting started</h2><p>Your next onboarding steps</p></div><a href="/tasks">View all →</a></div>{tasks.length?tasks.map(t=><div className="mini-task" key={t._id}><span className={t.status==='completed'?'mini-check done':'mini-check'}>{t.status==='completed'?'✓':'·'}</span><span>{t.title}</span><small>{t.status}</small></div>):<p className="muted">No tasks assigned yet.</p>}</section><section className="panel tip-panel"><div className="tip-icon">✦</div><p className="eyebrow">NEED A HAND?</p><h2>Your onboarding assistant is here.</h2><p>Ask questions about your handbook, policies and onboarding steps.</p><a className="button primary" href="/assistant">Ask the assistant ↗</a></section></div>
  </>;
}
