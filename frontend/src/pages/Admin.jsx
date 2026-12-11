import { useEffect,useState } from 'react';
import api from '../services/api';
import ProgressBar from '../components/ProgressBar';
export default function Admin() {
  const [employees,setEmployees]=useState([]);const [tasks,setTasks]=useState([]);const [form,setForm]=useState({name:'',email:'',password:''});const [task,setTask]=useState({title:'',description:'',employeeId:''});const [error,setError]=useState('');
  const load=()=>Promise.all([api.get('/employees'),api.get('/tasks')]).then(([e,t])=>{setEmployees(e.data);setTasks(t.data);}).catch(()=>setError('Could not load admin data.'));
  useEffect(()=>{load();},[]);
  const createEmployee=async e=>{e.preventDefault();try{await api.post('/employees',form);setForm({name:'',email:'',password:''});load();}catch(err){setError(err.response?.data?.message||'Employee creation failed.');}};
  const createTask=async e=>{e.preventDefault();try{await api.post('/tasks',task);setTask({title:'',description:'',employeeId:''});load();}catch(err){setError(err.response?.data?.message||'Task creation failed.');}};
  return <><p className="eyebrow">ADMIN WORKSPACE</p><h1>People & onboarding</h1><p className="muted">Manage employee accounts, assign tasks and monitor progress.</p>{error&&<p className="error-text">{error}</p>}
    <div className="admin-grid"><form className="panel form-stack" onSubmit={createEmployee}><h3>Add employee</h3><input placeholder="Full name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/><input type="email" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required/><input type="password" placeholder="Temporary password (8+ characters)" minLength="8" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required/><button className="button primary">Create employee</button></form>
    <form className="panel form-stack" onSubmit={createTask}><h3>Assign onboarding task</h3><input placeholder="Task title" value={task.title} onChange={e=>setTask({...task,title:e.target.value})} required/><input placeholder="Description" value={task.description} onChange={e=>setTask({...task,description:e.target.value})}/><select value={task.employeeId} onChange={e=>setTask({...task,employeeId:e.target.value})} required><option value="">Choose employee</option>{employees.map(u=><option key={u._id} value={u._id}>{u.name} · {u.email}</option>)}</select><button className="button primary">Assign task</button></form></div>
    <section className="panel"><div className="panel-heading"><div><h2>Employee progress</h2><p>{employees.length} employees</p></div></div>{employees.map(emp=><EmployeeProgress key={emp._id} employee={emp}/>)}</section>
    <section className="panel"><h2>Recent tasks</h2>{tasks.map(t=><div className="mini-task" key={t._id}><span>{t.title}</span><small>{t.employeeId?.name||'Employee'} · {t.status}</small></div>)}</section>
  </>;
}
function EmployeeProgress({employee}) {
  const [summary,setSummary]=useState(null);
  useEffect(()=>{api.get(`/progress/${employee._id}`).then(({data})=>setSummary(data)).catch(()=>{});},[employee._id]);
  return <div className="employee-row"><div className="avatar">{employee.name[0]}</div><div className="employee-info"><strong>{employee.name}</strong><small>{employee.email}</small></div><div className="employee-progress">{summary?<><div className="progress-label"><span>{summary.completed}/{summary.total} tasks</span><strong>{summary.percentage}%</strong></div><ProgressBar value={summary.percentage}/></>:<small>Loading progress…</small>}</div></div>;
}
