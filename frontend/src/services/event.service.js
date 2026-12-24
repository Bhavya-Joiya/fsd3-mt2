const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// Shared Fetch helper: throws the server's message when a request fails
export async function request(path, method = 'GET', body) {
  const res = await fetch(BASE + path, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
}
export const getEvents = () => request('/api/events');
export const addEvent = (event) => request('/api/events', 'POST', event);
export const deleteEvent = (id) => request(`/api/events/${id}`, 'DELETE');
