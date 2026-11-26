import React, { createContext, useContext, useState } from 'react';
import { DEMO_PARCELS } from '../data/demoGeoJSON';

const AnalysisContext = createContext();

export function AnalysisProvider({ children }) {
  // Flag indicating if analysis has run
  const [isAnalyzed, setIsAnalyzed] = useState(false);

  // Statistics before vs after analysis
  const [stats, setStats] = useState({
    totalParcels: 847,
    buildingsDetected: 1420,
    roadSegments: 94,
    avgConfidence: '82.4%',
    processingTime: '00:48',
    imagesProcessed: 23,
    pendingValidation: 38,
  });

  // Dynamic parcels data that can be approved/rejected/edited
  const [parcels, setParcels] = useState(DEMO_PARCELS);
  const [selectedParcel, setSelectedParcel] = useState(DEMO_PARCELS.features[23]?.properties || DEMO_PARCELS.features[0].properties);

  // Report Modal state
  const [isReportOpen, setIsReportOpen] = useState(false);

  // Mark analysis as complete and update stats dynamically
  const completeAnalysis = (customStats) => {
    setIsAnalyzed(true);
    setStats({
      totalParcels: 1248,
      buildingsDetected: 2436,
      roadSegments: 187,
      avgConfidence: '93.4%',
      processingTime: '02:34',
      imagesProcessed: 24,
      pendingValidation: 14,
      ...customStats,
    });
  };

  const updateParcelStatus = (id, newStatus) => {
    setParcels((prev) => {
      const updated = prev.features.map((f) => {
        if (f.properties.id === id) {
          return {
            ...f,
            properties: {
              ...f.properties,
              status: newStatus,
            },
          };
        }
        return f;
      });
      return { ...prev, features: updated };
    });

    setSelectedParcel((prev) => (prev?.id === id ? { ...prev, status: newStatus } : prev));
  };

  const batchApproveHigh = () => {
    setParcels((prev) => {
      const updated = prev.features.map((f) => {
        if (f.properties.confidence >= 90) {
          return {
            ...f,
            properties: {
              ...f.properties,
              status: 'approved',
            },
          };
        }
        return f;
      });
      return { ...prev, features: updated };
    });
  };

  return (
    <AnalysisContext.Provider
      value={{
        isAnalyzed,
        stats,
        parcels,
        selectedParcel,
        setSelectedParcel,
        completeAnalysis,
        updateParcelStatus,
        batchApproveHigh,
        isReportOpen,
        setIsReportOpen,
      }}
    >
      {children}
    </AnalysisContext.Provider>
  );
}

export function useAnalysis() {
  return useContext(AnalysisContext);
}

export default AnalysisContext;
