import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, GeoJSON, useMap } from 'react-leaflet';
import L from 'leaflet';
import { DEMO_CADASTRAL_ZONES } from '../data/demoCadastralZones';

// Fix Leaflet default icon asset paths in Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

function MapResizer() {
  const map = useMap();
  useEffect(() => {
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 250);
    return () => clearTimeout(timer);
  }, [map]);
  return null;
}

export default function MapView({
  parcels,
  buildings,
  roads,
  zones = DEMO_CADASTRAL_ZONES,
  selectedParcelId,
  onParcelSelect,
  layerVisibility = {
    parcels: true,
    boundaries: true,
    buildings: true,
    roads: true,
    zones: false,
    satellite: false,
  },
  center = [31.2533133, 75.703277],
  zoom = 16,
  height = '100%',
  scrollWheelZoom = true,
}) {
  const geoJsonRef = useRef(null);

  // Styling for Land Parcels & Parcel Boundaries
  const getParcelStyle = (feature) => {
    const isSelected = feature.properties.id === selectedParcelId;
    const conf = feature.properties.confidence || 0;

    let fillColor = '#10B981'; // High >= 90% (Green)
    let strokeColor = '#059669';

    if (conf < 70) {
      fillColor = '#EF4444'; // Low < 70% (Red)
      strokeColor = '#DC2626';
    } else if (conf <= 90) {
      fillColor = '#F59E0B'; // Medium 70-90% (Amber)
      strokeColor = '#D97706';
    }

    if (isSelected) {
      return {
        fillColor: '#3B82F6',
        fillOpacity: layerVisibility.parcels !== false ? 0.75 : 0,
        color: '#1D4ED8',
        weight: layerVisibility.boundaries !== false ? 3.5 : 0,
        dashArray: '',
      };
    }

    return {
      fillColor: layerVisibility.parcels !== false ? fillColor : 'transparent',
      fillOpacity: layerVisibility.parcels !== false ? 0.45 : 0,
      color: layerVisibility.boundaries !== false ? strokeColor : 'transparent',
      weight: layerVisibility.boundaries !== false ? 2 : 0,
      dashArray: conf < 70 ? '5, 5' : '',
    };
  };

  // 🏢 Buildings footprint styling
  const buildingStyle = {
    fillColor: '#6366F1',
    fillOpacity: 0.8,
    color: '#312E81',
    weight: 1.5,
  };

  // 🛣 Roads centerline styling
  const roadStyle = {
    color: '#0F172A',
    weight: 4.5,
    opacity: 0.9,
    dashArray: '',
  };

  // Cadastral Zones styling
  const zoneStyle = (feature) => {
    return {
      fillColor: feature.properties.color || '#3B82F6',
      fillOpacity: 0.12,
      color: feature.properties.color || '#2563EB',
      weight: 2.5,
      dashArray: '8, 6',
    };
  };

  const onEachParcelFeature = (feature, layer) => {
    const p = feature.properties;

    layer.on({
      click: () => {
        if (onParcelSelect) {
          onParcelSelect(p);
        }
      },
      mouseover: (e) => {
        const l = e.target;
        if (p.id !== selectedParcelId) {
          l.setStyle({
            weight: 3,
            fillOpacity: 0.65,
          });
        }
      },
      mouseout: (e) => {
        const l = e.target;
        if (p.id !== selectedParcelId) {
          l.setStyle(getParcelStyle(feature));
        }
      },
    });

    layer.bindTooltip(
      `<div class="p-1 font-sans text-xs">
        <strong class="text-slate-900">${p.id}</strong> (${p.surveyNo || 'SY-Unit'})<br/>
        <span class="text-slate-600">Confidence:</span> <strong class="${p.confidence >= 90 ? 'text-emerald-600' : p.confidence >= 70 ? 'text-amber-600' : 'text-rose-600'}">${p.confidence}%</strong><br/>
        <span class="text-slate-600">Land Use:</span> ${p.landUse}<br/>
        <span class="text-slate-600">Building:</span> <strong>${p.building || 'None'}</strong>
      </div>`,
      { sticky: true, direction: 'top' }
    );
  };

  const tileUrl = layerVisibility.satellite
    ? 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
    : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

  const tileAttribution = layerVisibility.satellite
    ? '&copy; Esri World Imagery (High-Res Aerial Orthomosaic)'
    : '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

  return (
    <div style={{ height, width: '100%' }} className="relative rounded-xl overflow-hidden shadow-inner border border-slate-200">
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={scrollWheelZoom}
      >
        <MapResizer />
        <TileLayer
          key={layerVisibility.satellite ? 'sat' : 'osm'}
          attribution={tileAttribution}
          url={tileUrl}
        />

        {/* Cadastral Revenue Zones layer */}
        {layerVisibility.zones && zones && (
          <GeoJSON key="zones-layer" data={zones} style={zoneStyle} />
        )}

        {/* 🛣 Roads layer */}
        {layerVisibility.roads && roads && (
          <GeoJSON key="roads-layer" data={roads} style={roadStyle} />
        )}

        {/* 🟩 Land Parcels & 📐 Boundaries */}
        {(layerVisibility.parcels || layerVisibility.boundaries) && parcels && (
          <GeoJSON
            key={`parcels-layer-${selectedParcelId || 'none'}-${layerVisibility.parcels}-${layerVisibility.boundaries}`}
            ref={geoJsonRef}
            data={parcels}
            style={getParcelStyle}
            onEachFeature={onEachParcelFeature}
          />
        )}

        {/* 🏢 Buildings layer */}
        {layerVisibility.buildings && buildings && (
          <GeoJSON key="buildings-layer" data={buildings} style={buildingStyle} />
        )}
      </MapContainer>
    </div>
  );
}
