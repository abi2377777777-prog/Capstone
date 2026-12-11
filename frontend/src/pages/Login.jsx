import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export default function Login() {
  const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [error,setError]=useState('');
  const {login}=useAuth(); const navigate=useNavigate();
  const submit=async(e)=>{e.preventDefault();setError('');try{const user=await login(email,password);navigate(user.role==='admin'?'/admin':'/');}catch(err){setError(err.response?.data?.message||'Unable to log in.');}};
  return <div className="auth-page"><div className="auth-card"><div className="brand centered"><span className="brand-mark">O</span><span>onboardly</span></div><p className="eyebrow">WELCOME BACK</p><h1>Sign in to your workspace</h1><p className="muted">Pick up where you left off in your onboarding journey.</p><form onSubmit={submit} className="form-stack"><label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="you@company.com"/></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required placeholder="Enter your password"/></label>{error&&<p className="error-text">{error}</p>}<button className="button primary full">Sign in</button></form><p className="auth-foot">New employee? <Link to="/register">Create an account</Link></p></div></div>;
}
