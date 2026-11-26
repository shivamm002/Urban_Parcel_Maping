const mongoose = require('mongoose');

const parcelSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  feature: { type: mongoose.Schema.Types.Mixed, required: true },
  sortOrder: { type: Number, required: true },
}, { versionKey: false });

parcelSchema.index({ 'feature.properties.status': 1 });
parcelSchema.index({ 'feature.properties.confidence': 1 });

module.exports = mongoose.models.Parcel || mongoose.model('Parcel', parcelSchema);
