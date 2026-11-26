const geoService = require('../services/geoService');

async function exportGeoJSON(req, res) {
  const parcels = await geoService.getParcels();
  const filename = 'bengaluru_ward42_cadastral_parcels.geojson';

  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  res.setHeader('Content-Type', 'application/geo+json');
  res.send(JSON.stringify(parcels, null, 2));
}

async function exportCSV(req, res) {
  const csvData = await geoService.generateCSV();
  const filename = 'bengaluru_ward42_cadastral_register.csv';

  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  res.setHeader('Content-Type', 'text/csv');
  res.send(csvData);
}

module.exports = {
  exportGeoJSON,
  exportCSV,
};
