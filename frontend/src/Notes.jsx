import { useEffect, useState } from 'react';
import { api } from './api.js';

export default function Notes({ token, onLogout }) {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const handle = (err) => {
    if (err.status === 401) return onLogout();
    setError(err.message);
  };

  const load = () =>
    api('/notes', { token })
      .then(setNotes)
      .catch(handle);

  useEffect(() => {
    load();
  }, []);

  const reset = () => {
    setTitle('');
    setContent('');
    setEditingId(null);
  };

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (editingId) {
        await api(`/notes/${editingId}`, { method: 'PUT', body: { title, content }, token });
      } else {
        await api('/notes', { method: 'POST', body: { title, content }, token });
      }
      reset();
      load();
    } catch (err) {
      handle(err);
    }
  };

  const edit = (note) => {
    setEditingId(note.id);
    setTitle(note.title);
    setContent(note.content);
  };

  const remove = async (id) => {
    try {
      await api(`/notes/${id}`, { method: 'DELETE', token });
      load();
    } catch (err) {
      handle(err);
    }
  };

  return (
    <div>
      <button className="logout" onClick={onLogout}>Logout</button>
      <form onSubmit={submit} className="card">
        <h2>{editingId ? 'Edit Catatan' : 'Catatan Baru'}</h2>
        {error && <p className="error">{error}</p>}
        <input placeholder="Judul" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <textarea placeholder="Isi catatan" value={content} onChange={(e) => setContent(e.target.value)} />
        <div className="row">
          <button type="submit">{editingId ? 'Simpan' : 'Tambah'}</button>
          {editingId && <button type="button" onClick={reset}>Batal</button>}
        </div>
      </form>
      {notes.map((n) => (
        <div key={n.id} className="card">
          <h3>{n.title}</h3>
          <p>{n.content}</p>
          <div className="row">
            <button onClick={() => edit(n)}>Edit</button>
            <button onClick={() => remove(n.id)}>Hapus</button>
          </div>
        </div>
      ))}
    </div>
  );
}
