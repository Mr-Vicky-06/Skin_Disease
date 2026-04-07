import React, { useEffect, useState } from 'react';
import { CheckCircle2, Circle, Loader2 } from 'lucide-react';

const STEPS = [
  'Denoising Image',
  'Hair Removal',
  'Contrast Enhancement',
  'Reflection Removal'
];

export default function PreprocessingStatus({ isProcessing, isComplete }) {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (isComplete) {
      setActiveStep(STEPS.length);
      return;
    }

    if (isProcessing) {
      setActiveStep(0);
      // Simulate progress through steps
      const interval = setInterval(() => {
        setActiveStep(prev => {
          if (prev >= STEPS.length - 1) {
            clearInterval(interval);
            return prev;
          }
          return prev + 1;
        });
      }, 700);
      
      return () => clearInterval(interval);
    } else {
      setActiveStep(0);
    }
  }, [isProcessing, isComplete]);

  return (
    <div className="glass-card p-6">
      <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4 flex items-center justify-between">
        Pipeline Status
        {isProcessing && <span className="text-xs text-medical-600 capitalize py-1 px-2 bg-medical-50 rounded-md animate-pulse">Running</span>}
        {isComplete && <span className="text-xs text-green-600 capitalize py-1 px-2 bg-green-50 rounded-md">Completed</span>}
      </h3>
      
      <div className="space-y-4">
        {STEPS.map((step, index) => {
          const isDone = activeStep > index || isComplete;
          const isCurrent = activeStep === index && !isComplete && isProcessing;
          const isPending = activeStep < index && !isComplete;

          return (
            <div key={index} className="flex items-start gap-4">
              <div className="mt-0.5 relative z-10 bg-white">
                {isDone ? (
                  <CheckCircle2 size={20} className="text-green-500" />
                ) : isCurrent ? (
                  <Loader2 size={20} className="text-medical-500 animate-spin" />
                ) : (
                  <Circle size={20} className="text-slate-300" />
                )}
              </div>
              <div className={`flex-1 transition-opacity duration-300 ${isPending ? 'opacity-40' : 'opacity-100'}`}>
                <p className={`text-sm font-medium ${isDone ? 'text-slate-700' : isCurrent ? 'text-medical-700' : 'text-slate-500'}`}>
                  {step}
                </p>
                {isCurrent && (
                  <div className="h-1.5 w-full bg-slate-100 rounded-full mt-2 overflow-hidden">
                    <div className="h-full bg-medical-500 rounded-full animate-pulse" style={{ width: '100%' }}></div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
