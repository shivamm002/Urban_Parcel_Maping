const geoService = require('../services/geoService');

async function getParcels(req, res) {
  const { status, minConfidence, search } = req.query;
  const result = await geoService.getParcels({ status, minConfidence, search });
  res.json({
    success: true,
    count: result.features.length,
    data: result,
  });
}

async function getParcel(req, res) {
  const parcel = await geoService.getParcelById(req.params.id);
  if (!parcel) {
    return res.status(404).json({ success: false, message: 'Parcel not found' });
  }
  res.json({ success: true, data: parcel });
}

async function updateValidation(req, res) {
  const { id } = req.params;
  const { status } = req.body;

  if (!['approved', 'pending', 'review', 'rejected'].includes(status)) {
    return res.status(400).json({ success: false, message: 'Invalid validation status' });
  }

  const updated = await geoService.updateParcelStatus(id, status);
  if (!updated) {
    return res.status(404).json({ success: false, message: 'Parcel not found' });
  }

  res.json({ success: true, message: `Parcel ${id} status updated to ${status}`, data: updated });
}

function getBuildings(req, res) {
  res.json({ success: true, data: geoService.getBuildings() });
}

function getRoads(req, res) {
  res.json({ success: true, data: geoService.getRoads() });
}

module.exports = {
  getParcels,
  getParcel,
  updateValidation,
  getBuildings,
  getRoads,
};
