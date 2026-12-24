import { useEffect, useState } from 'react';
import RegistrationForm from '../components/RegistrationForm';
import { getEvents } from '../services/event.service';
import { getRegistrations, addRegistration } from '../services/registration.service';

export default function Registrations({ view }) {
  const [rows, setRows] = useState([]);
  const [message, setMessage] = useState('');
  useEffect(() => {
    (view === 'form' ? getEvents() : getRegistrations()).then(setRows).catch((e) => setMessage(e.message));
  }, [view]);

  if (view === 'form') {
    const register = async (data) => {
      try { await addRegistration(data); setMessage('Student registered'); return true; }
      catch (e) { setMessage(e.message); return false; }
    };
    return (<><RegistrationForm events={rows} onRegister={register} /><p role="status">{message}</p></>);
  }
  return (
    <div className="scroll">
      <p role="status">{message}</p>
      <table>
        <thead><tr>{['Name', 'Roll number', 'Email', 'Department', 'Event', 'Venue', 'Date'].map((h) => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r) => r.studentName && (
          <tr key={r._id}>
            <td>{r.studentName}</td><td>{r.rollNumber}</td><td>{r.email}</td><td>{r.department}</td>
            <td>{r.eventId?.title}</td><td>{r.eventId?.venue}</td>
            <td>{r.eventId && new Date(r.eventId.eventDate).toLocaleDateString('en-IN')}</td>
          </tr>))}
        </tbody>
      </table>
    </div>
  );
}
