import { useState } from 'react';
import { api } from './api.js';

export default function Auth({ onLogin }) {
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setInfo('');
    try {
      if (mode === 'register') {
        await api('/auth/register', { method: 'POST', body: { email, password } });
        setMode('login');
        setInfo('Registrasi berhasil, silakan login');
        return;
      }
      const { access_token } = await api('/auth/login', { method: 'POST', body: { email, password } });
      onLogin(access_token);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={submit} className="card">
      <h2>{mode === 'login' ? 'Login' : 'Registrasi'}</h2>
      {info && <p className="info">{info}</p>}
      {error && <p className="error">{error}</p>}
      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <input
        type="password"
        placeholder="Password (min. 6 karakter)"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <button type="submit">{mode === 'login' ? 'Login' : 'Daftar'}</button>
      <p className="switch" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
        {mode === 'login' ? 'Belum punya akun? Daftar' : 'Sudah punya akun? Login'}
      </p>
    </form>
  );
}
