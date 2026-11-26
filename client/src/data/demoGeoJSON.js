// DEMO DATASET — Simulated AI Output for Urban Planning Parcel Mapping
// Center: Lovely Professional University, Phagwara (lat: 31.2533133, lng: 75.7032770)
// These parcels simulate the output of an AI cadastral extraction model.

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

// Grid: 5 columns x 6 rows of parcels
// Base corner: [75.698, 31.248]
// Each cell: ~0.0018 lng wide, ~0.0015 lat tall, with 0.0002 gap
const BASE_LNG = 75.698;
const BASE_LAT = 31.248;
const CELL_W = 0.0018;
const CELL_H = 0.0015;
const GAP = 0.0002;

function makeParcel(col, row, index) {
  const minLng = BASE_LNG + col * (CELL_W + GAP);
  const maxLng = minLng + CELL_W;
  const minLat = BASE_LAT + row * (CELL_H + GAP);
  const maxLat = minLat + CELL_H;

  // Determine building presence
  const hasBuilding = (index % 3 !== 2); // ~66% of parcels have buildings detected
  const isP1024 = (index === 23); // index 23 is P-1024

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
      zone: col < 3 ? (row >= 3 ? 'Zone-A (Residential)' : 'Zone-B (Commercial)') : 'Zone-C (Civic)',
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

const features = [];
let idx = 0;
for (let row = 0; row < 6; row++) {
  for (let col = 0; col < 5; col++) {
    features.push(makeParcel(col, row, idx));
    idx++;
  }
}

export const DEMO_PARCELS = {
  type: 'FeatureCollection',
  name: 'Urban Planning Demo Parcels — LPU Campus, Phagwara, Punjab',
  crs: { type: 'name', properties: { name: 'EPSG:4326' } },
  features,
};

export default DEMO_PARCELS;
