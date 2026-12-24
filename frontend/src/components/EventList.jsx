export default function EventList({ events, onDelete }) {
  if (!events.length) return <p>No events to show.</p>;
  return (
    <div className="grid">
      {events.map((e) => (
        <article key={e._id}>
          <h3>{e.title}</h3>
          <p><b>{e.category}</b>, {new Date(e.eventDate).toLocaleDateString('en-IN')}</p>
          <p>{e.venue}. Capacity {e.maxParticipants}</p>
          <p>{e.description}</p>
          <button className="danger" onClick={() => onDelete(e)}>Delete event</button>
        </article>
      ))}
    </div>
  );
}
