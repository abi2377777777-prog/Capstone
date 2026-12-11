import ChatWindow from '../components/ChatWindow';
import { useEffect,useState } from 'react';
import api from '../services/api';
export default function Assistant() {
  const [history,setHistory]=useState([]);
  useEffect(()=>{api.get('/ai/history').then(({data})=>setHistory(data)).catch(()=>{});},[]);
  return <><p className="eyebrow">YOUR AI GUIDE</p><h1>Onboarding assistant</h1><p className="muted">Get answers grounded in the handbooks and guides uploaded by your admin.</p><div className="assistant-layout"><ChatWindow/><aside className="panel history-panel"><h3>Recent questions</h3>{history.length?history.slice(0,8).map(h=><div className="history-item" key={h._id}><strong>{h.question}</strong><small>{new Date(h.createdAt).toLocaleDateString()}</small></div>):<p className="muted">Your previous questions will appear here.</p>}</aside></div></>;
}
