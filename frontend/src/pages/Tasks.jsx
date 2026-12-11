import { useEffect,useState } from 'react';
import api from '../services/api';
import TaskCard from '../components/TaskCard';
export default function Tasks() {
  const [tasks,setTasks]=useState([]);const [error,setError]=useState('');
  const load=()=>api.get('/tasks').then(({data})=>setTasks(data)).catch(()=>setError('Could not load tasks.'));
  useEffect(()=>{load();},[]);
  const complete=async id=>{try{await api.patch(`/tasks/${id}/complete`);load();}catch(e){setError(e.response?.data?.message||'Could not update task.');}};
  return <><p className="eyebrow">YOUR CHECKLIST</p><h1>My onboarding tasks</h1><p className="muted">Complete each step to make your first days easier.</p>{error&&<p className="error-text">{error}</p>}<div className="task-list">{tasks.map(t=><TaskCard key={t._id} task={t} onComplete={complete}/>)}</div>{!tasks.length&&<div className="panel">No onboarding tasks assigned yet.</div>}</>;
}
