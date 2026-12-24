import { useState } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Events from './pages/Events';
import Registrations from './pages/Registrations';

// Edit your footer details here
const STUDENT = { name: '[YOUR NAME]', roll: '[YOUR ROLL NUMBER]' };

export default function App() {
  const [page, setPage] = useState('Dashboard');
  return (
    <>
      <Navbar page={page} setPage={setPage} />
      <main>
        <h1>{page}</h1>
        {page === 'Dashboard' && <Dashboard />}
        {page === 'Manage events' && <Events />}
        {page === 'Register student' && <Registrations view="form" />}
        {page === 'View registrations' && <Registrations view="list" />}
      </main>
      <footer>Student Name: {STUDENT.name} | Roll Number: {STUDENT.roll}</footer>
    </>
  );
}
