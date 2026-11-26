import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

// Projects
export const getProjects = () => api.get('/projects');
export const getProject = (id) => api.get(`/projects/${id}`);
export const createProject = (data) => api.post('/projects', data);

// Upload
export const uploadImage = (formData) =>
  api.post('/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

// Analysis
export const startAnalysis = (projectId) => api.post('/analysis/start', { projectId });
export const getAnalysisStatus = (jobId) => api.get(`/analysis/${jobId}/status`);

// Parcels
export const getParcels = (filters = {}) => api.get('/parcels', { params: filters });
export const getParcel = (id) => api.get(`/parcels/${id}`);

// Validation
export const updateValidation = (id, status) =>
  api.put(`/validation/${id}`, { status });

// Export
export const exportGeoJSON = () => api.get('/export/geojson', { responseType: 'blob' });
export const exportCSV = () => api.get('/export/csv', { responseType: 'blob' });

export default api;
