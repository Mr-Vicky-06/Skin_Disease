import React from 'react';
import { AlertCircle, Target, Zap } from 'lucide-react';

export default function PredictionResult({ results }) {
  if (!results) return null;

  const { disease, confidence, riskLevel } = results;
  const percentage = (confidence * 100).toFixed(1);

  const getRiskColors = (risk) => {
    switch (risk.toLowerCase()) {
      case 'high':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'medium':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'low':
        return 'bg-green-50 text-green-700 border-green-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const riskColors = getRiskColors(riskLevel);

  return (
    <div className="glass-card p-6">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-1 flex items-center gap-2">
            <Zap size={16} className="text-medical-500" />
            AI Diagnosis
          </h2>
          <h3 className="text-2xl font-bold text-slate-900 mt-1">{disease}</h3>
        </div>
        <div className={`px-4 py-1.5 rounded-full border text-sm font-bold tracking-wide uppercase flex items-center gap-2 shadow-sm ${riskColors}`}>
          {riskLevel === 'High' && <AlertCircle size={16} />}
          {riskLevel} Risk
        </div>
      </div>

      <div className="bg-slate-50 rounded-xl p-5 border border-slate-100">
        <div className="flex justify-between items-end mb-2">
          <span className="text-sm font-semibold text-slate-700 flex items-center gap-2">
            <Target size={16} className="text-slate-400" />
            Confidence Score
          </span>
          <span className="text-2xl font-bold tracking-tight text-medical-600">
            {percentage}%
          </span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-3 mb-1 shadow-inner overflow-hidden">
          <div 
            className="bg-medical-500 h-3 rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
        <p className="text-xs text-slate-500 text-right mt-2">Model prediction reliability metric</p>
      </div>
    </div>
  );
}
