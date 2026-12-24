import { request } from './event.service';
export const getRegistrations = () => request('/api/registrations');
export const addRegistration = (data) => request('/api/registrations', 'POST', data);
