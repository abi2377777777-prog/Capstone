import { useState } from 'react';
import api from '../services/api';
export default function ChatWindow() {
  const [question,setQuestion] = useState(''); const [messages,setMessages] = useState([]); const [busy,setBusy] = useState(false); const [error,setError] = useState('');
  const send = async (e) => { e.preventDefault(); if (!question.trim() || busy) return;
    const q = question.trim(); setMessages((m) => [...m,{ role:'user', text:q }]); setQuestion(''); setBusy(true); setError('');
    try { const {data} = await api.post('/ai/ask',{question:q}); setMessages((m)=>[...m,{role:'assistant',text:data.answer,sources:data.sources}]); }
    catch (err) { setError(err.response?.data?.message || 'The assistant is temporarily unavailable.'); }
    finally { setBusy(false); }
  };
  return <section className="chat-panel"><div className="chat-head"><div className="ai-avatar">✦</div><div><strong>Onboarding assistant</strong><span>Answers from your uploaded documents</span></div><span className="online-dot">● Ready</span></div>
    <div className="chat-messages">{messages.length===0 && <div className="empty-chat"><div className="ai-avatar large">✦</div><h3>How can I help you settle in?</h3><p>Ask about company policies, onboarding steps or handbook information.</p><div className="suggestion" onClick={()=>setQuestion('What should I complete during my first week?')}>What should I complete during my first week? ↗</div></div>}
    {messages.map((m,i)=><div key={i} className={`message ${m.role}`}><div>{m.text}</div>{m.sources?.length>0 && <small>Sources: {m.sources.join(', ')}</small>}</div>)}
    {busy && <div className="message assistant">Searching your onboarding documents…</div>}</div>
    {error && <p className="error-text">{error}</p>}
    <form className="chat-input" onSubmit={send}><input value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Ask your onboarding question…" maxLength="2000"/><button className="button primary" disabled={busy || !question.trim()}>Send ↑</button></form>
    <p className="tiny-note">The assistant uses uploaded resources. Verify important policy details with HR.</p>
  </section>;
}
