const { isValidObjectId } = require('mongoose');
const Event = require('../models/Event');
const Registration = require('../models/Registration');

exports.create = async (req, res) => {
  const data = new Registration(req.body);
  await data.validate(); // all fields present and well formed
  if (!isValidObjectId(data.eventId)) return res.status(400).json({ message: 'Invalid event ID' });
  const event = await Event.findById(data.eventId);
  if (!event) return res.status(404).json({ message: 'Selected event does not exist' });
  if (await Registration.exists({ rollNumber: data.rollNumber, eventId: event._id }))
    return res.status(409).json({ message: 'This student is already registered for this event' });
  if (await Registration.countDocuments({ eventId: event._id }) >= event.maxParticipants)
    return res.status(409).json({ message: 'This event is full' });
  res.status(201).json(await data.save());
};

exports.list = async (req, res) =>
  res.json(await Registration.find().populate('eventId').sort({ createdAt: -1 }));
