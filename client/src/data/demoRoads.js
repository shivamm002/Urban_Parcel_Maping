// DEMO DATASET — Road Network (Simulated AI Output)
export const DEMO_ROADS = {
  type: 'FeatureCollection',
  name: 'Demo Road Network',
  features: [
    // Horizontal arterial roads
    {
      type: 'Feature',
      properties: { id: 'R-001', name: 'Campus South Road', type: 'arterial' },
      geometry: { type: 'LineString', coordinates: [[75.6975, 31.2470], [75.7060, 31.2470]] },
    },
    {
      type: 'Feature',
      properties: { id: 'R-002', name: 'LPU Campus Main Road', type: 'arterial' },
      geometry: { type: 'LineString', coordinates: [[75.6975, 31.2510], [75.7060, 31.2510]] },
    },
    {
      type: 'Feature',
      properties: { id: 'R-003', name: 'Campus North Road', type: 'local' },
      geometry: { type: 'LineString', coordinates: [[75.6975, 31.2540], [75.7060, 31.2540]] },
    },
    // Vertical roads
    {
      type: 'Feature',
      properties: { id: 'R-004', name: 'East-West Connector', type: 'local' },
      geometry: { type: 'LineString', coordinates: [[75.6978, 31.2465], [75.6978, 31.2550]] },
    },
    {
      type: 'Feature',
      properties: { id: 'R-005', name: 'Central Avenue', type: 'arterial' },
      geometry: { type: 'LineString', coordinates: [[75.7018, 31.2465], [75.7018, 31.2550]] },
    },
    {
      type: 'Feature',
      properties: { id: 'R-006', name: 'Western Service Road', type: 'local' },
      geometry: { type: 'LineString', coordinates: [[75.7058, 31.2465], [75.7058, 31.2550]] },
    },
  ],
};

export default DEMO_ROADS;
