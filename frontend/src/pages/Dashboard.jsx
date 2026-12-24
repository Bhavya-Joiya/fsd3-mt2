import { useEffect, useState } from 'react';
import { getEvents } from '../services/event.service';
import { getRegistrations } from '../services/registration.service';

export default function Dashboard() {
  const [totals, setTotals] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    Promise.all([getEvents(), getRegistrations()])
      .then(([e, r]) => setTotals({ events: e.length, registrations: r.length }))
      .catch((err) => setError(err.message));
  }, []);
  if (error) return <p role="alert">{error}</p>;
  if (!totals) return <p>Loading...</p>;
  return (
    <div className="grid">
      <article><p>Total events</p><h2>{totals.events}</h2></article>
      <article><p>Total registrations</p><h2>{totals.registrations}</h2></article>
    </div>
  );
}
