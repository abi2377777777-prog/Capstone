import { useEffect,useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import ResourceCard from '../components/ResourceCard';
export default function Resources() {
  const {user}=useAuth();const [items,setItems]=useState([]);const [title,setTitle]=useState('');const [file,setFile]=useState(null);const [error,setError]=useState('');const [busy,setBusy]=useState(false);
  const load=()=>api.get('/resources').then(({data})=>setItems(data)).catch(()=>setError('Could not load resources.'));
  useEffect(()=>{load();},[]);
  const upload=async e=>{e.preventDefault();if(!file)return;const data=new FormData();data.append('title',title);data.append('file',file);setBusy(true);setError('');try{await api.post('/resources',data);setTitle('');setFile(null);e.target.reset();load();}catch(err){setError(err.response?.data?.message||'Upload failed. Check PDF and AI configuration.');}finally{setBusy(false);}};
  const remove=async id=>{if(!window.confirm('Delete this resource and its indexed vectors?'))return;try{await api.delete(`/resources/${id}`);load();}catch(e){setError(e.response?.data?.message||'Delete failed.');}};
  return <><p className="eyebrow">KNOWLEDGE LIBRARY</p><h1>Resources</h1><p className="muted">Handbooks and guides to help you get started.</p>{error&&<p className="error-text">{error}</p>}{user?.role==='admin'&&<form className="upload-panel" onSubmit={upload}><h3>Upload a PDF resource</h3><input placeholder="Resource title" value={title} onChange={e=>setTitle(e.target.value)} required/><input type="file" accept="application/pdf,.pdf" onChange={e=>setFile(e.target.files[0])} required/><button className="button primary" disabled={busy}>{busy?'Uploading and indexing…':'Upload PDF'}</button><small>PDF only · Maximum 5 MB · AI indexing requires Gemini and Pinecone configuration.</small></form>}<div className="resource-list">{items.map(r=><ResourceCard key={r._id} resource={r} isAdmin={user?.role==='admin'} onDelete={remove}/>)}</div>{!items.length&&<div className="panel">No resources uploaded yet.</div>}</>;
}
