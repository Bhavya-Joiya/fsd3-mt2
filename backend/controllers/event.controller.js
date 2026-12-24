const { isValidObjectId } = require('mongoose');
const Event = require('../models/Event');
const Registration = require('../models/Registration');

exports.create = async (req, res) => res.status(201).json(await Event.create(req.body));

exports.list = async (req, res) => res.json(await Event.find().sort({ eventDate: 1 }));

exports.remove = async (req, res) => {
  if (!isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid event ID' });
  const event = await Event.findByIdAndDelete(req.params.id);
  if (!event) return res.status(404).json({ message: 'Event not found' });
  await Registration.deleteMany({ eventId: event._id }); // no orphan registrations
  res.json({ message: 'Event and its registrations deleted' });
};
