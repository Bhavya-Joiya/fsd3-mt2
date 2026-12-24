const { Schema, model } = require('mongoose');
const text = { type: String, required: true, trim: true };
const schema = new Schema({
  studentName: text, department: text,
  rollNumber: { ...text, uppercase: true },
  email: { ...text, lowercase: true, match: [/^\S+@\S+\.\S+$/, 'Enter a valid email'] },
  eventId: { type: Schema.Types.ObjectId, ref: 'Event', required: true }
}, { timestamps: true });
// One registration per student per event, enforced by the database
schema.index({ rollNumber: 1, eventId: 1 }, { unique: true });
module.exports = model('Registration', schema);
