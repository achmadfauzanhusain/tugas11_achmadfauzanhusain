import { useState } from 'react';
import Auth from './Auth.jsx';
import Notes from './Notes.jsx';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));

  const login = (t) => {
    localStorage.setItem('token', t);
    setToken(t);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  return (
    <div className="container">
      <h1>Catatan</h1>
      {token ? <Notes token={token} onLogout={logout} /> : <Auth onLogin={login} />}
    </div>
  );
}
