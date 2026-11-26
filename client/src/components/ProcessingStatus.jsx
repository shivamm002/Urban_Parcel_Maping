import React from 'react';
import { CheckCircle2, Loader2, Image, Layers, Box, Compass, Cpu, FileCheck, ShieldCheck } from 'lucide-react';

export default function ProcessingStatus({ stages, currentStageIndex, isComplete }) {
  const stageIcons = [
    Image,         // 1. Image Uploaded
    Layers,        // 2. Image Preprocessing
    Box,           // 3. Building Detection
    Compass,       // 4. Road Detection
    Layers,        // 5. Parcel Boundary Detection
    Cpu,           // 6. Cadastral Feature Extraction
    FileCheck,     // 7. GIS Layer Generation
    CheckCircle2,  // 8. Analysis Completed
  ];

  const overallProgress = isComplete
    ? 100
    : Math.round(((currentStageIndex + 0.5) / stages.length) * 100);

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2.5">
            {!isComplete ? (
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-600"></span>
              </span>
            ) : (
              <span className="flex h-3 w-3 rounded-full bg-emerald-600"></span>
            )}
            <h3 className="font-bold text-slate-800 text-sm sm:text-base">
              {isComplete
                ? 'AI Cadastral Pipeline Completed Successfully'
                : `Processing Stage ${currentStageIndex + 1} of ${stages.length}: ${stages[currentStageIndex]?.name}`}
            </h3>
          </div>
          <span className={`text-xs font-bold px-3 py-1 rounded-full border ${
            isComplete
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
              : 'bg-blue-50 text-blue-700 border-blue-200'
          }`}>
            {overallProgress}%
          </span>
        </div>

        {/* Animated Progress Bar */}
        <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden p-0.5 border border-slate-200/60">
          <div
            className={`h-full rounded-full transition-all duration-500 ease-out ${
              isComplete
                ? 'bg-gradient-to-r from-emerald-500 to-teal-600'
                : 'bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 animate-pulse'
            }`}
            style={{ width: `${overallProgress}%` }}
          />
        </div>
      </div>

      {/* 8 Stages Grid/Timeline */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {stages.map((stage, idx) => {
          const isFinished = isComplete || idx < currentStageIndex;
          const isCurrent = !isComplete && idx === currentStageIndex;
          const StageIcon = stageIcons[idx] || Layers;

          let statusBadge;
          if (isFinished) {
            statusBadge = (
              <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                <CheckCircle2 size={11} /> Completed
              </span>
            );
          } else if (isCurrent) {
            statusBadge = (
              <span className="flex items-center gap-1 text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
                <Loader2 size={11} className="animate-spin text-blue-600" /> Active
              </span>
            );
          } else {
            statusBadge = (
              <span className="text-[10px] font-medium text-slate-400 bg-slate-50 px-2 py-0.5 rounded-full">
                Queued
              </span>
            );
          }

          return (
            <div
              key={stage.id || idx}
              className={`flex items-start gap-3 p-3 rounded-xl transition-all duration-200 border ${
                isCurrent
                  ? 'bg-blue-50/70 border-blue-300 ring-2 ring-blue-500/10 shadow-sm'
                  : isFinished
                  ? 'bg-emerald-50/20 border-slate-200/80'
                  : 'bg-slate-50/40 border-slate-100 opacity-60'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 ${
                  isFinished
                    ? 'bg-emerald-100 text-emerald-700'
                    : isCurrent
                    ? 'bg-blue-600 text-white shadow-sm ring-2 ring-blue-200'
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                {isFinished ? (
                  <CheckCircle2 size={16} />
                ) : isCurrent ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <StageIcon size={16} />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1 mb-0.5">
                  <h4 className="text-xs font-bold text-slate-800 truncate">
                    {idx + 1}. {stage.name}
                  </h4>
                  {statusBadge}
                </div>
                <p className="text-[11px] text-slate-500 line-clamp-2 leading-tight">
                  {stage.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
