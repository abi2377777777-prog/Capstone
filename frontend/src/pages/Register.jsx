import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export default function Register() {
  const [form,setForm]=useState({name:'',email:'',password:''});const [error,setError]=useState('');const {register}=useAuth();const navigate=useNavigate();
  const change=e=>setForm({...form,[e.target.name]:e.target.value});
  const submit=async e=>{e.preventDefault();setError('');try{await register(form);navigate('/');}catch(err){setError(err.response?.data?.message||'Unable to register.');}};
  return <div className="auth-page"><div className="auth-card"><div className="brand centered"><span className="brand-mark">O</span><span>onboardly</span></div><p className="eyebrow">GET STARTED</p><h1>Create your employee account</h1><p className="muted">Your onboarding journey starts here.</p><form onSubmit={submit} className="form-stack"><label>Full name<input name="name" value={form.name} onChange={change} required maxLength="100"/></label><label>Work email<input type="email" name="email" value={form.email} onChange={change} required/></label><label>Password<input type="password" name="password" value={form.password} onChange={change} required minLength="8"/></label>{error&&<p className="error-text">{error}</p>}<button className="button primary full">Create account</button></form><p className="auth-foot">Already registered? <Link to="/login">Sign in</Link></p></div></div>;
}
