const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  internship: { type: mongoose.Schema.Types.ObjectId, ref: 'Internship', required: true },
  status: { type: String, enum: ['applied', 'shortlisted', 'rejected', 'hired'], default: 'applied' },
  appliedAt: { type: Date, default: Date.now },
  feedback: String,
  rating: Number
}, { timestamps: true });

module.exports = mongoose.model('Application', applicationSchema);
