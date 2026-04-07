import React from 'react';
import { Stethoscope, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

export default function RecommendationPanel({ riskLevel }) {
  if (!riskLevel) return null;

  const getRecommendation = (risk) => {
    switch (risk.toLowerCase()) {
      case 'high':
        return {
          icon: <AlertTriangle className="text-red-500" size={24} />,
          title: 'Immediate Consultation Required',
          message: 'Consult a dermatologist immediately for a formal biopsy and clinical assessment.',
          bgClass: 'bg-red-50',
          borderClass: 'border-red-200'
        };
      case 'medium':
        return {
          icon: <Clock className="text-amber-500" size={24} />,
          title: 'Further Verification Needed',
          message: 'Further clinical verification is recommended. Schedule a non-urgent appointment.',
          bgClass: 'bg-amber-50',
          borderClass: 'border-amber-200'
        };
      case 'low':
        return {
          icon: <CheckCircle className="text-green-500" size={24} />,
          title: 'Monitor Condition',
          message: 'Retake image if conditions change. Currently assessing low probability of malignancy.',
          bgClass: 'bg-green-50',
          borderClass: 'border-green-200'
        };
      default:
        return {
          icon: <Stethoscope className="text-slate-500" size={24} />,
          title: 'Assessment Complete',
          message: 'Review findings with your local healthcare provider.',
          bgClass: 'bg-slate-50',
          borderClass: 'border-slate-200'
        };
    }
  };

  const rec = getRecommendation(riskLevel);

  return (
    <div className={`rounded-xl border p-6 flex flex-col md:flex-row gap-4 items-start md:items-center shadow-sm ${rec.bgClass} ${rec.borderClass}`}>
      <div className="p-3 bg-white rounded-xl shadow-sm">
        {rec.icon}
      </div>
      <div>
        <h3 className="font-bold text-slate-800 text-lg">{rec.title}</h3>
        <p className="text-slate-600 text-sm mt-1">{rec.message}</p>
      </div>
    </div>
  );
}
