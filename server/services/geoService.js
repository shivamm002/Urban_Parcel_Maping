const Parcel = require('../models/Parcel');
const Project = require('../models/Project');
const demoProjects = require('../data/demoProjects');
const { parcels, buildings, roads } = require('../data/demoData');

async function seedDemoData() {
  const [projectCount, parcelCount] = await Promise.all([
    Project.countDocuments(),
    Parcel.countDocuments(),
  ]);

  if (projectCount === 0) {
    await Project.insertMany(
      demoProjects.map((project, index) => ({
        ...project,
        sortOrder: demoProjects.length - index,
      }))
    );
  }

  if (parcelCount === 0) {
    await Parcel.insertMany(
      parcels.features.map((feature, index) => ({
        id: feature.properties.id,
        feature,
        sortOrder: index,
      }))
    );
  }
}

async function getParcels(filters = {}) {
  const query = {};

  if (filters.status && filters.status !== 'all') {
    query['feature.properties.status'] = filters.status;
  }

  if (filters.minConfidence !== undefined && filters.minConfidence !== '') {
    const minConfidence = Number(filters.minConfidence);
    if (Number.isFinite(minConfidence)) {
      query['feature.properties.confidence'] = { $gte: minConfidence };
    } else {
      query.id = { $exists: false };
    }
  }

  if (filters.search) {
    const search = String(filters.search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const expression = { $regex: search, $options: 'i' };
    query.$or = [
      { 'feature.properties.id': expression },
      { 'feature.properties.owner': expression },
      { 'feature.properties.landUse': expression },
    ];
  }

  const documents = await Parcel.find(query)
    .sort({ sortOrder: 1 })
    .select('feature -_id')
    .lean();

  return {
    ...parcels,
    features: documents.map((document) => document.feature),
  };
}

async function getParcelById(id) {
  const document = await Parcel.findOne({ id }).select('feature -_id').lean();
  return document ? document.feature.properties : null;
}

async function updateParcelStatus(id, status) {
  const document = await Parcel.findOneAndUpdate(
    { id },
    { $set: { 'feature.properties.status': status } },
    { new: true }
  ).select('feature -_id').lean();

  return document ? document.feature.properties : null;
}

function getBuildings() {
  return buildings;
}

function getRoads() {
  return roads;
}

async function generateCSV() {
  const collection = await getParcels();
  const headers = ['Parcel ID', 'Survey No', 'Area (m²)', 'Confidence (%)', 'Status', 'Land Use', 'Owner', 'Ward'];
  const rows = collection.features.map((feature) => {
    const p = feature.properties;
    return [p.id, p.surveyNo || '', p.area, p.confidence, p.status, p.landUse, p.owner, p.ward].join(',');
  });
  return [headers.join(','), ...rows].join('\n');
}

module.exports = {
  seedDemoData,
  getParcels,
  getParcelById,
  updateParcelStatus,
  getBuildings,
  getRoads,
  generateCSV,
};
