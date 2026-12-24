import { useState } from 'react';
const EMPTY = { studentName: '', rollNumber: '', email: '', department: '', eventId: '' };
const FIELDS = [['studentName', 'Student name'], ['rollNumber', 'Roll number'], ['email', 'Email'], ['department', 'Department']];

export default function RegistrationForm({ events, onRegister }) {
  const [form, setForm] = useState(EMPTY);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    if (await onRegister(form)) setForm(EMPTY);
  };
  return (
    <form onSubmit={submit}>
      {FIELDS.map(([name, label]) => (
        <label key={name}>{label}
          <input name={name} type={name === 'email' ? 'email' : 'text'} value={form[name]} onChange={change} required />
        </label>
      ))}
      <label>Event<select name="eventId" value={form.eventId} onChange={change} required>
        <option value="">Select an event</option>
        {events.map((e) => <option key={e._id} value={e._id}>{e.title}</option>)}
      </select></label>
      <button>Register student</button>
    </form>
  );
}
