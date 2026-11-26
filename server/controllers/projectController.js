const { v4: uuidv4 } = require('uuid');
const Project = require('../models/Project');

async function getProjects(req, res) {
  const projects = await Project.find()
    .sort({ sortOrder: -1 })
    .select('-_id -__v -sortOrder')
    .lean();
  res.json({ success: true, count: projects.length, data: projects });
}

async function getProject(req, res) {
  const project = await Project.findOne({ id: req.params.id })
    .select('-_id -__v -sortOrder')
    .lean();
  if (!project) {
    return res.status(404).json({ success: false, message: 'Project not found' });
  }
  res.json({ success: true, data: project });
}

async function createProject(req, res) {
  const {
    name,
    location,
    area,
    imageryType,
    crs,
    resolution,
    existingCadastre,
    description,
  } = req.body || {};
  const projectName = typeof name === 'string' ? name.trim() : '';
  const projectLocation = typeof location === 'string' ? location.trim() : '';
  const projectArea = typeof area === 'string' ? area.trim() : '';
  if (!projectName || !projectLocation || !projectArea || !['Drone', 'Satellite'].includes(imageryType)) {
    return res.status(400).json({
      success: false,
      message: 'Project name, location, ward, and a valid imagery type are required.',
    });
  }

  const newProject = {
    id: `proj-${uuidv4().substring(0, 8)}`,
    name: projectName,
    location: projectLocation,
    area: projectArea,
    imageryType,
    parcels: 0,
    status: 'processing',
    date: new Date().toISOString().split('T')[0],
    crs: crs || 'EPSG:4326 (WGS 84 - Lat/Long)',
    resolution: typeof resolution === 'string' ? resolution.trim() : '',
    existingCadastre: Boolean(existingCadastre),
    description: description || '',
    avgConfidence: null,
  };

  await Project.create({ ...newProject, sortOrder: Date.now() });
  res.status(201).json({ success: true, data: newProject });
}

module.exports = {
  getProjects,
  getProject,
  createProject,
};
