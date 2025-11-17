import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const submit = (e) => { e.preventDefault(); navigate('/dashboard'); };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', padding: '32px' }}>
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ color: 'white', fontSize: 28, fontWeight: 700 }}>Sign Up</div>
        <Link to="/" className="glass-light" style={{ padding: '8px 12px', borderRadius: 12, color: 'white', textDecoration: 'none' }}>Home</Link>
      </div>
      <div className="glass" style={{ padding: 24, borderRadius: 16, maxWidth: 520, margin: '0 auto' }}>
        <form onSubmit={submit} style={{ display: 'grid', gap: 12 }}>
          <input value={form.name} onChange={(e)=>setForm({ ...form, name: e.target.value })} placeholder="Name" type="text" style={{ padding: '12px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.06)', color: 'white' }} />
          <input value={form.email} onChange={(e)=>setForm({ ...form, email: e.target.value })} placeholder="Email" type="email" style={{ padding: '12px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.06)', color: 'white' }} />
          <input value={form.password} onChange={(e)=>setForm({ ...form, password: e.target.value })} placeholder="Password" type="password" style={{ padding: '12px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.06)', color: 'white' }} />
          <button type="submit" className="glass" style={{ padding: '12px', borderRadius: '12px', border: 'none', color: 'white', cursor: 'pointer' }}>Create Account</button>
        </form>
        <div style={{ marginTop: 12, color: 'var(--text-secondary)', fontSize: 12 }}>Already have an account? <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>Login</Link></div>
      </div>
    </div>
  );
}