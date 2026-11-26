import { DEMO_PARCELS } from '../data/demoGeoJSON';

/**
 * Trigger a file download in the browser.
 */
function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Download the demo parcels as a GeoJSON file.
 */
export function downloadGeoJSON(data = DEMO_PARCELS, filename = 'urban_parcels_ward42.geojson') {
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: 'application/geo+json' });
  triggerDownload(blob, filename);
}

/**
 * Convert parcel features to CSV and download.
 */
export function downloadCSV(features = DEMO_PARCELS.features, filename = 'urban_parcels_ward42.csv') {
  const headers = ['Parcel ID', 'Survey No', 'Area (m²)', 'Confidence (%)', 'Status', 'Land Use', 'Owner', 'Ward'];
  const rows = features.map((f) => {
    const p = f.properties;
    return [p.id, p.surveyNo || '', p.area, p.confidence, p.status, p.landUse, p.owner, p.ward].join(',');
  });
  const csv = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  triggerDownload(blob, filename);
}

/**
 * Format area in m² with units.
 */
export function formatArea(sqm) {
  if (sqm >= 10000) return `${(sqm / 10000).toFixed(2)} ha`;
  return `${sqm} m²`;
}

/**
 * Return a Tailwind text color class based on confidence score.
 */
export function getConfidenceColor(confidence) {
  if (confidence >= 90) return 'text-green-700';
  if (confidence >= 70) return 'text-yellow-700';
  return 'text-red-700';
}

/**
 * Return Tailwind badge classes based on confidence score.
 */
export function getConfidenceBadgeClass(confidence) {
  if (confidence >= 90) return 'bg-green-100 text-green-800 border border-green-200';
  if (confidence >= 70) return 'bg-yellow-100 text-yellow-800 border border-yellow-200';
  return 'bg-red-100 text-red-800 border border-red-200';
}

/**
 * Return Tailwind badge classes based on status string.
 */
export function getStatusBadgeClass(status) {
  switch (status) {
    case 'approved':
    case 'completed':
      return 'bg-green-100 text-green-800 border border-green-200';
    case 'pending':
    case 'processing':
      return 'bg-blue-100 text-blue-800 border border-blue-200';
    case 'review':
    case 'validation_required':
      return 'bg-amber-100 text-amber-800 border border-amber-200';
    case 'rejected':
      return 'bg-red-100 text-red-800 border border-red-200';
    default:
      return 'bg-gray-100 text-gray-800 border border-gray-200';
  }
}

/**
 * Return human-readable label for a status value.
 */
export function getStatusLabel(status) {
  const labels = {
    approved: 'Approved',
    pending: 'Pending',
    review: 'Needs Review',
    rejected: 'Rejected',
    completed: 'Completed',
    processing: 'Processing',
    validation_required: 'Validation Required',
  };
  return labels[status] || status;
}

/**
 * Get confidence level label.
 */
export function getConfidenceLabel(confidence) {
  if (confidence >= 90) return 'High';
  if (confidence >= 70) return 'Medium';
  return 'Low';
}
