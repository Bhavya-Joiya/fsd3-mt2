import { useEffect, useState } from 'react';
import EventForm from '../components/EventForm';
import EventList from '../components/EventList';
import { getEvents, addEvent, deleteEvent } from '../services/event.service';

export default function Events() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState('');
  const load = () => getEvents().then(setEvents).catch((e) => setMessage(e.message));
  useEffect(() => { load(); }, []);

  // Runs an action, shows the result, reloads the list
  const run = async (action, done) => {
    try { await action(); setMessage(done); await load(); return true; }
    catch (e) { setMessage(e.message); return false; }
  };
  const remove = (event) => {
    if (window.confirm(`Delete "${event.title}" and its registrations?`))
      run(() => deleteEvent(event._id), 'Event deleted');
  };
  return (
    <>
      <EventForm onAdd={(data) => run(() => addEvent(data), 'Event added')} />
      <p role="status">{message}</p>
      <input placeholder="Search by title" value={search} onChange={(e) => setSearch(e.target.value)} />
      <EventList events={events.filter((e) => e.title.toLowerCase().includes(search.toLowerCase()))} onDelete={remove} />
    </>
  );
}
