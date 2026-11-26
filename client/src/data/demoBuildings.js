// DEMO DATASET — Building Footprints (Simulated AI Output)
const BASE_LNG = 75.698;
const BASE_LAT = 31.248;
const CELL_W = 0.0018;
const CELL_H = 0.0015;
const GAP = 0.0002;

function makeBuilding(col, row, bIdx, offsetX, offsetY, wFrac, hFrac, type, floors) {
  const cellMinLng = BASE_LNG + col * (CELL_W + GAP);
  const cellMinLat = BASE_LAT + row * (CELL_H + GAP);
  const minLng = cellMinLng + CELL_W * offsetX;
  const minLat = cellMinLat + CELL_H * offsetY;
  const maxLng = minLng + CELL_W * wFrac;
  const maxLat = minLat + CELL_H * hFrac;
  const area = Math.round((maxLng - minLng) * 111320 * (maxLat - minLat) * 110540);
  return {
    type: 'Feature',
    properties: {
      id: `B-${String(bIdx).padStart(3, '0')}`,
      type,
      floors,
      area: Math.abs(area) || 120,
    },
    geometry: {
      type: 'Polygon',
      coordinates: [[
        [minLng, minLat],
        [maxLng, minLat],
        [maxLng, maxLat],
        [minLng, maxLat],
        [minLng, minLat],
      ]],
    },
  };
}

export const DEMO_BUILDINGS = {
  type: 'FeatureCollection',
  name: 'Demo Building Footprints',
  features: [
    makeBuilding(0, 0, 1, 0.1, 0.1, 0.7, 0.7, 'residential', 2),
    makeBuilding(1, 0, 2, 0.15, 0.15, 0.6, 0.65, 'commercial', 4),
    makeBuilding(2, 0, 3, 0.1, 0.1, 0.65, 0.7, 'residential', 1),
    makeBuilding(3, 1, 4, 0.1, 0.1, 0.7, 0.6, 'residential', 3),
    makeBuilding(4, 1, 5, 0.15, 0.15, 0.55, 0.6, 'commercial', 5),
    makeBuilding(0, 2, 6, 0.1, 0.1, 0.65, 0.65, 'residential', 2),
    makeBuilding(1, 2, 7, 0.1, 0.1, 0.7, 0.7, 'residential', 1),
    makeBuilding(2, 2, 8, 0.15, 0.15, 0.6, 0.6, 'commercial', 3),
    makeBuilding(3, 3, 9, 0.1, 0.1, 0.65, 0.7, 'residential', 2),
    makeBuilding(4, 3, 10, 0.1, 0.1, 0.7, 0.65, 'residential', 1),
    makeBuilding(0, 4, 11, 0.15, 0.15, 0.6, 0.65, 'commercial', 4),
    makeBuilding(1, 4, 12, 0.1, 0.1, 0.65, 0.7, 'residential', 2),
    makeBuilding(2, 5, 13, 0.1, 0.1, 0.7, 0.65, 'residential', 3),
    makeBuilding(3, 5, 14, 0.15, 0.15, 0.55, 0.6, 'residential', 1),
    makeBuilding(4, 5, 15, 0.1, 0.1, 0.65, 0.7, 'commercial', 2),
  ],
};

export default DEMO_BUILDINGS;
