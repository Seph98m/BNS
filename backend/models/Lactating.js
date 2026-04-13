const mongoose = require('mongoose');

const lactatingSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number },
  address: { type: String },
  barangay: { type: String },
  contactNumber: { type: String },
  weight: { type: Number },
  height: { type: Number },
  infant: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Child'  // ← referencing sa Child collection
  },
  registeredBy: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User'
  },
}, { timestamps: true });

module.exports = mongoose.model('Lactating', lactatingSchema);