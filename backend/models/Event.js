const { Schema, model } = require('mongoose');
const text = { type: String, required: true, trim: true };
module.exports = model('Event', new Schema({
  title: text, description: text, venue: text,
  category: { ...text, enum: ['Workshop', 'Seminar', 'Hackathon', 'Competition'] },
  eventDate: { type: Date, required: true },
  maxParticipants: { type: Number, required: true, min: 1 }
}, { timestamps: true }));
