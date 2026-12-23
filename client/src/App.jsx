import { useEffect, useState } from 'react';

const API = 'http://localhost:5001/api/medicines';
const empty = { name: '', quantity: '', expiryDate: '', category: '' };
const labels = ['Expired', 'Expiring soon', 'Low stock', 'OK'];
const sorters = {
  expiry: (a, b) => a.expiryDate.localeCompare(b.expiryDate),
  name: (a, b) => a.name.localeCompare(b.name),
  quantity: (a, b) => a.quantity - b.quantity,
};

function daysLeft(date) {
  const today = new Date(new Date().toISOString().slice(0, 10));
  const days = Math.round((new Date(date) - today) / 86400000);
  if (days < 0) return `${-days} days ago`;
  return days === 0 ? 'today' : `in ${days} days`;
}

export default function App() {
  const [medicines, setMedicines] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [sort, setSort] = useState('expiry');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  async function request(url, method = 'GET', body) {
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: body && JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    return data;
  }

  async function load() {
    try {
      setMedicines(await request(API));
    } catch (e) {
      setMessage(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function run(action, success) {
    try {
      setMessage('');
      await action();
      await load();
      setMessage(success);
    } catch (e) {
      setMessage(e.message);
    }
  }

  function reset() {
    setForm(empty);
    setEditId(null);
  }

  function save(e) {
    e.preventDefault();
    run(async () => {
      await request(editId ? `${API}/${editId}` : API, editId ? 'PUT' : 'POST', form);
      reset();
    }, editId ? 'Medicine updated' : 'Medicine added');
  }

  function edit(m) {
    setEditId(m._id);
    setForm({ name: m.name, quantity: m.quantity, expiryDate: m.expiryDate.slice(0, 10), category: m.category || '' });
  }

  function remove(m) {
    if (!window.confirm(`Delete ${m.name}?`)) return;
    run(() => request(`${API}/${m._id}`, 'DELETE'), 'Medicine deleted');
  }

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const attention = medicines.filter((m) => m.status !== 'OK').length;
  const shown = medicines
    .filter((m) => m.name.toLowerCase().includes(search.toLowerCase()))
    .filter((m) => filter === 'All' || m.status === filter)
    .sort(sorters[sort]);

  return (
    <main>
      <h1>Medicine Tracker</h1>
      {attention > 0 && <p className="alert">⚠️ {attention} medicine(s) need attention</p>}

      <div className="cards">
        {labels.map((l) => (
          <button key={l} className={`card ${l.split(' ')[0]}`} onClick={() => setFilter(filter === l ? 'All' : l)}>
            {l}: {medicines.filter((m) => m.status === l).length}
          </button>
        ))}
      </div>

      {message && <p className="alert">{message}</p>}

      <form onSubmit={save}>
        <input name="name" placeholder="Name" value={form.name} onChange={change} required />
        <input name="quantity" type="number" min="0" step="1" placeholder="Quantity" value={form.quantity} onChange={change} required />
        <input name="expiryDate" type="date" value={form.expiryDate} onChange={change} required />
        <input name="category" placeholder="Category" value={form.category} onChange={change} />
        <button>{editId ? 'Update' : 'Add'}</button>
        {editId && <button type="button" onClick={reset}>Cancel</button>}
      </form>

      <div className="toolbar">
        <input placeholder="Search by name" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          {['All', ...labels].map((l) => <option key={l}>{l}</option>)}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="expiry">Sort by expiry</option>
          <option value="name">Sort by name</option>
          <option value="quantity">Sort by quantity</option>
        </select>
      </div>

      {loading ? <p>Loading...</p> : shown.length === 0 ? <p>No medicines found.</p> : (
        <table>
          <thead>
            <tr><th>Name</th><th>Qty</th><th>Expiry</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {shown.map((m) => (
              <tr key={m._id}>
                <td>{m.name}<br /><small>{m.category}</small></td>
                <td>{m.quantity}</td>
                <td>{m.expiryDate.slice(0, 10)}<br /><small>{daysLeft(m.expiryDate)}</small></td>
                <td><span className={`badge ${m.status.split(' ')[0]}`}>{m.status}</span></td>
                <td>
                  <button onClick={() => run(() => request(`${API}/${m._id}/use`, 'PATCH'), 'Quantity updated')}>Use one</button>
                  <button onClick={() => run(() => request(`${API}/${m._id}`, 'PUT', { quantity: m.quantity + 10 }), 'Stock added')}>+10</button>
                  <button onClick={() => edit(m)}>Edit</button>
                  <button onClick={() => remove(m)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}