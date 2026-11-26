// DEMO DATASET — Cadastral Revenue Zones (EPSG:4326)
export const DEMO_CADASTRAL_ZONES = {
  type: 'FeatureCollection',
  name: 'Cadastral Administrative Sectors & Revenue Zones',
  features: [
    {
      type: 'Feature',
      properties: {
        id: 'ZONE-A',
        name: 'Zone A: North-West Residential Sector',
        code: 'LPU-PHG-ZN-01',
        type: 'Residential Density Zone',
        color: '#3B82F6',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [75.6970, 31.2525],
          [75.7035, 31.2525],
          [75.7035, 31.2590],
          [75.6970, 31.2590],
          [75.6970, 31.2525],
        ]],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'ZONE-B',
        name: 'Zone B: South-West Mixed Commercial Corridor',
        code: 'LPU-PHG-ZN-02',
        type: 'Commercial Transit Corridor',
        color: '#F59E0B',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [75.6970, 31.2465],
          [75.7035, 31.2465],
          [75.7035, 31.2525],
          [75.6970, 31.2525],
          [75.6970, 31.2465],
        ]],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'ZONE-C',
        name: 'Zone C: Eastern Civic & High-Density Sector',
        code: 'LPU-PHG-ZN-03',
        type: 'Civic / Urban Development Zone',
        color: '#8B5CF6',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [75.7035, 31.2465],
          [75.7095, 31.2465],
          [75.7095, 31.2590],
          [75.7035, 31.2590],
          [75.7035, 31.2465],
        ]],
      },
    },
  ],
};

export default DEMO_CADASTRAL_ZONES;
