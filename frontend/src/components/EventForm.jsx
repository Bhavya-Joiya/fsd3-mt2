import { useState } from 'react';
const EMPTY = { title: '', description: '', category: 'Workshop', venue: '', eventDate: '', maxParticipants: '' };

export default function EventForm({ onAdd }) {
  const [form, setForm] = useState(EMPTY);
  const bind = (name) => ({ name, value: form[name], required: true,
    onChange: (e) => setForm({ ...form, [name]: e.target.value }) });
  const submit = async (e) => {
    e.preventDefault();
    if (await onAdd(form)) setForm(EMPTY); // keep input if saving failed
  };
  return (
    <form onSubmit={submit}>
      <label>Title<input {...bind('title')} /></label>
      <label>Category<select {...bind('category')}>
        {['Workshop', 'Seminar', 'Hackathon', 'Competition'].map((c) => <option key={c}>{c}</option>)}
      </select></label>
      <label>Venue<input {...bind('venue')} /></label>
      <label>Date<input type="date" {...bind('eventDate')} /></label>
      <label>Maximum participants<input type="number" min="1" {...bind('maxParticipants')} /></label>
      <label>Description<textarea {...bind('description')} /></label>
      <button>Add event</button>
    </form>
  );
}
