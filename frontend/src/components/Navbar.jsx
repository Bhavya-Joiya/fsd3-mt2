const PAGES = ['Dashboard', 'Manage events', 'Register student', 'View registrations'];
export default function Navbar({ page, setPage }) {
  return (
    <nav>
      <strong>Campus Events</strong>
      {PAGES.map((p) => (
        <button key={p} className={p === page ? 'active' : ''} onClick={() => setPage(p)}>{p}</button>
      ))}
    </nav>
  );
}
