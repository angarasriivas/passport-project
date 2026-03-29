const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  // Step 1: Personal Details
  personalDetails: {
    firstName: String,
    lastName: String,
    dateOfBirth: String,
    placeOfBirth: String,
    gender: String
  },

  // Step 2: Address Details
  addressDetails: {
    street: String,
    city: String,
    state: String,
    zipCode: String
  },

  // Step 3: Documents
  documents: [{
    type: { type: String },
    url: { type: String },
    name: { type: String }
  }],

  // Step 4: Appointment
  appointment: {
    date: String,
    time: String,
    location: String
  },

  status: { type: String, enum: ['draft', 'submitted', 'approved', 'rejected'], default: 'draft' },
  submittedAt: { type: Date },
  lastSavedAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Application', applicationSchema);
