// Server-side Demo Data: 30 Cadastral Parcels, 15 Buildings, 6 Roads
const owners = [
  'Rajesh Kumar', 'Priya Sharma', 'Mohammed Aslam', 'Sunita Reddy', 'Vikram Nair',
  'Ananya Iyer', 'Suresh Patel', 'Meera Krishnan', 'Arun Bose', 'Divya Menon',
  'Sanjay Gupta', 'Kavitha Rao', 'Ravi Shankar', 'Lakshmi Devi', 'Ajay Singh',
  'Pooja Nambiar', 'Vijay Kumar', 'Rekha Pillai', 'Deepak Joshi', 'Nandini Shetty',
  'Ashok Pandey', 'Usha Narayanan', 'Manoj Tiwari', 'Saritha Babu', 'Kiran Desai',
  'Leela Krishnamurthy', 'Ramesh Choudhary', 'Anita Saxena', 'Ganesh Murthy', 'Preeti Verma',
];

const landUses = [
  'Residential', 'Residential', 'Residential', 'Commercial', 'Residential',
  'Mixed Use', 'Residential', 'Commercial', 'Open Space', 'Residential',
  'Industrial', 'Residential', 'Mixed Use', 'Residential', 'Commercial',
  'Residential', 'Residential', 'Open Space', 'Mixed Use', 'Residential',
  'Commercial', 'Residential', 'Residential', 'Industrial', 'Residential',
  'Residential', 'Mixed Use', 'Residential', 'Commercial', 'Residential',
];

const confidences = [
  97, 94, 91, 88, 95, 76, 93, 82, 67, 96,
  84, 72, 98, 89, 63, 91, 78, 85, 70, 93,
  88, 96, 64, 94, 92, 77, 86, 95, 68, 90,
];

const statuses = [
  'approved', 'approved', 'approved', 'pending', 'approved',
  'review', 'approved', 'pending', 'rejected', 'approved',
  'pending', 'review', 'approved', 'approved', 'rejected',
  'approved', 'pending', 'pending', 'review', 'approved',
  'approved', 'approved', 'rejected', 'review', 'approved',
  'review', 'pending', 'approved', 'rejected', 'approved',
];

const areas = [
  245, 312, 198, 420, 176, 531, 289, 367, 143, 455,
  622, 201, 338, 492, 167, 284, 398, 215, 573, 321,
  445, 263, 189, 245, 302, 434, 256, 387, 512, 274,
];

const BASE_LNG = 75.698;
const BASE_LAT = 31.248;
const CELL_W = 0.0018;
const CELL_H = 0.0015;
const GAP = 0.0002;

function makeParcel(col, row, index) {
  const minLng = Number((BASE_LNG + col * (CELL_W + GAP)).toFixed(6));
  const maxLng = Number((minLng + CELL_W).toFixed(6));
  const minLat = Number((BASE_LAT + row * (CELL_H + GAP)).toFixed(6));
  const maxLat = Number((minLat + CELL_H).toFixed(6));
  const hasBuilding = (index % 3 !== 2);
  const isP1024 = (index === 23);

  return {
    type: 'Feature',
    properties: {
      id: isP1024 ? 'P-1024' : `P-${1001 + index}`,
      area: isP1024 ? 245 : areas[index],
      confidence: isP1024 ? 94 : confidences[index],
      status: isP1024 ? 'review' : statuses[index],
      landUse: isP1024 ? 'Residential' : landUses[index],
      building: isP1024 ? 'Detected' : (hasBuilding ? 'Detected' : 'None'),
      owner: owners[index],
      ward: 'LPU Campus, Phagwara, Punjab',
      projectId: 'demo-project-001',
      surveyNo: `SY-${4200 + index}`,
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

const parcelFeatures = [];
let idx = 0;
for (let row = 0; row < 6; row++) {
  for (let col = 0; col < 5; col++) {
    parcelFeatures.push(makeParcel(col, row, idx));
    idx++;
  }
}

const parcels = {
  type: 'FeatureCollection',
  name: 'Urban Planning Demo Parcels — LPU Campus, Phagwara, Punjab',
  crs: { type: 'name', properties: { name: 'EPSG:4326' } },
  features: parcelFeatures,
};

const buildings = {
  type: 'FeatureCollection',
  name: 'Demo Building Footprints',
  features: [
    {
      type: 'Feature',
      properties: { id: 'B-001', type: 'residential', floors: 2, area: 120 },
      geometry: { type: 'Polygon', coordinates: [[[75.6982, 31.2482], [75.6992, 31.2482], [75.6992, 31.2490], [75.6982, 31.2490], [75.6982, 31.2482]]] },
    },
    {
      type: 'Feature',
      properties: { id: 'B-002', type: 'commercial', floors: 4, area: 240 },
      geometry: { type: 'Polygon', coordinates: [[[75.7002, 31.2482], [75.7012, 31.2482], [75.7012, 31.2491], [75.7002, 31.2491], [75.7002, 31.2482]]] },
    },
    {
      type: 'Feature',
      properties: { id: 'B-003', type: 'residential', floors: 1, area: 95 },
      geometry: { type: 'Polygon', coordinates: [[[75.7022, 31.2482], [75.7032, 31.2482], [75.7032, 31.2490], [75.7022, 31.2490], [75.7022, 31.2482]]] },
    },
  ],
};

const roads = {
  type: 'FeatureCollection',
  name: 'Demo Road Network',
  features: [
    {
      type: 'Feature',
      properties: { id: 'R-001', name: 'LPU Campus Main Road', type: 'arterial' },
      geometry: { type: 'LineString', coordinates: [[75.6975, 31.2510], [75.7060, 31.2510]] },
    },
    {
      type: 'Feature',
      properties: { id: 'R-002', name: 'Central Boulevard', type: 'arterial' },
      geometry: { type: 'LineString', coordinates: [[75.7018, 31.2465], [75.7018, 31.2550]] },
    },
  ],
};

module.exports = {
  parcels,
  buildings,
  roads,
};
