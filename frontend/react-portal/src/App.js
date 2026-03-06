import React, { useEffect, useState } from 'react';

const MOCK_TRANSACTIONS = [
  { id: 1, type: 'deposit', amount: 500.0, timestamp: new Date().toISOString(), description: 'Mock deposit' },
  { id: 2, type: 'withdrawal', amount: 120.0, timestamp: new Date().toISOString(), description: 'Mock ATM withdrawal' }
];

function App() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mockMode, setMockMode] = useState(false);
  const [form, setForm] = useState({ type: 'deposit', amount: '', description: '' });

  useEffect(() => {
    // Try to fetch real transactions from backend; if it fails, fall back to mock data so the UI runs standalone.
    fetch('/api/transactions')
      .then((r) => {
        if (!r.ok) throw new Error('Network response not ok');
        return r.json();
      })
      .then((data) => {
        setTransactions(data);
        setLoading(false);
      })
      .catch((err) => {
        console.warn('Backend not available, running in mock mode:', err.message);
        setTransactions(MOCK_TRANSACTIONS);
        setMockMode(true);
        setLoading(false);
      });
  }, []);

  const reload = () => {
    setLoading(true);
    fetch('/api/transactions')
      .then((r) => {
        if (!r.ok) throw new Error('Network response not ok');
        return r.json();
      })
      .then((data) => {
        setTransactions(data);
        setMockMode(false);
        setLoading(false);
      })
      .catch((err) => {
        console.warn('Backend not available, running in mock mode:', err.message);
        setTransactions(MOCK_TRANSACTIONS);
        setMockMode(true);
        setLoading(false);
      });
  };

  const createTransaction = async (e) => {
    e.preventDefault();
    const payload = {
      type: form.type,
      amount: parseFloat(form.amount),
      description: form.description,
    };

    try {
      const res = await fetch('/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Failed to create');
      const created = await res.json();
      // Refresh list (optimistically add)
      setTransactions((prev) => [created, ...prev]);
      setForm({ type: 'deposit', amount: '', description: '' });
      setMockMode(false);
    } catch (err) {
      console.error(err);
      alert('Failed to create transaction (backend may be offline)');
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Automated Banking Portal </h1>
      {mockMode && (
        <div style={{ padding: 8, background: '#fff3cd', borderRadius: 4, marginBottom: 12 }}>
          <strong>Mock mode:</strong> Backend not reachable — showing sample transactions only.
        </div>
      )}

      <section style={{ marginBottom: 20, background: '#fff', padding: 12, borderRadius: 6 }}>
        <h3>Create transaction</h3>
        <form onSubmit={createTransaction} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
            <option value="deposit">deposit</option>
            <option value="withdrawal">withdrawal</option>
            <option value="transfer">transfer</option>
          </select>
          <input placeholder="amount" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />
          <input placeholder="description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <button type="submit">Create</button>
          <button type="button" onClick={reload}>Refresh</button>
        </form>
      </section>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div>
          <h2>Transactions</h2>
          {transactions.length === 0 ? (
            <p>No transactions yet</p>
          ) : (
            <ul>
              {transactions.map((t) => (
                <li key={t.id}>
                  {t.type} — {t.amount} — {new Date(t.timestamp).toLocaleString()} {t.description ? `— ${t.description}` : ''}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
