require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json());
// Express 4 does not catch async errors itself, so wrap each handler
const wrap = (router) => {
  router.stack.forEach((l) => l.route.stack.forEach((s) => {
    const fn = s.handle;
    s.handle = (req, res, next) => fn(req, res, next).catch(next);
  }));
  return router;
};
app.use('/api/events', wrap(require('./routes/event.routes')));
app.use('/api/registrations', wrap(require('./routes/registration.routes')));
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));
app.use((err, req, res, next) => {
  if (err.code === 11000) return res.status(409).json({ message: 'This student is already registered for this event' });
  const bad = err.name === 'ValidationError' || err.type === 'entity.parse.failed';
  if (!bad) console.error(err);
  res.status(bad ? 400 : 500).json({ message: bad ? err.message : 'Server error' });
});

connectDB()
  .then(() => app.listen(process.env.PORT || 5000, () => console.log('Server running')))
  .catch((err) => { console.error('MongoDB connection failed:', err.message); process.exit(1); });
