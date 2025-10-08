import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { postLogin } from '../apiClient';
import "../styles/Login.css"

export default function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  async function submit(e) {
    e.preventDefault();
    const res = await postLogin({ email, password });
    if (res.token) {
    
      sessionStorage.setItem('bus_token', res.token);
      sessionStorage.setItem('bus_userId', res.userId);
      nav('/');
    } else setErr(res.message || 'Login failed');
  }

  return (
    <div className='page-wrap small'>
      <h2>Sign in</h2>
      <form onSubmit={submit}>
        
       <label>Email</label> <input value={email} onChange={e => setEmail(e.target.value)} placeholder='you@example.com' />
      
        <label>Password</label><input type='password' value={password} onChange={e => setPassword(e.target.value)} />
        <button type='submit'>Login</button>
        {err && <div className='alert'>{err}</div>}
        <div className='hint'>Sample: rohan@example.com / 123456</div>
      </form>
    </div>
  );
}
