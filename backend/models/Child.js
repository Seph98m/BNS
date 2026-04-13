const mongoose = require('mongoose');

const childSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  address: { type: String },
  guardian: { type: String },
  weight: { type: Number },
  height: { type: Number },
}, { timestamps: true });

module.exports = mongoose.model('Child', childSchema);