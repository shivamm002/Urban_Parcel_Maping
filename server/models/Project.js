const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  location: { type: String, required: true },
  area: { type: String, required: true },
  imageryType: { type: String, required: true },
  parcels: { type: Number, default: 0 },
  status: { type: String, required: true },
  date: { type: String, required: true },
  crs: { type: String, required: true },
  resolution: { type: String, default: '' },
  existingCadastre: { type: Boolean, default: false },
  description: { type: String, default: '' },
  avgConfidence: { type: Number, default: null },
  sortOrder: { type: Number, required: true },
}, { versionKey: false });

module.exports = mongoose.models.Project || mongoose.model('Project', projectSchema);
