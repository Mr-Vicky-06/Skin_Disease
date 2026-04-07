import React, { useState } from 'react';
import { Layers, Info } from 'lucide-react';

export default function GradCamView({ file }) {
  const [opacity, setOpacity] = useState(60);
  const [showTooltip, setShowTooltip] = useState(false);

  if (!file) return null;

  return (
    <div className="glass-card p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-sm font-semibold text-slate-800 uppercase tracking-wider flex items-center gap-2">
          <Layers size={18} className="text-medical-500" />
          Explainable AI (Grad-CAM)
        </h2>
        
        <div className="relative">
          <button 
            className="text-slate-400 hover:text-medical-600 transition-colors p-1"
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
          >
            <Info size={18} />
          </button>
          
          {showTooltip && (
            <div className="absolute right-0 top-8 w-64 p-3 bg-slate-800 text-white text-xs rounded-lg shadow-xl z-10 transition-opacity">
              <p className="font-semibold text-medical-300 mb-1">What is this?</p>
              Red areas indicate regions the AI model focused on to make its prediction.
            </div>
          )}
        </div>
      </div>

      <div className="relative rounded-2xl overflow-hidden bg-slate-900 group aspect-video flex justify-center items-center h-64 border border-slate-200">
        {/* Original Image */}
        <img 
          src={file.url} 
          alt="Original Scan" 
          className="absolute inset-0 w-full h-full object-cover" 
        />
        
        {/* Mocking the Heatmap Layer over the same image */}
        <div 
          className="absolute inset-0 w-full h-full bg-gradient-to-tr from-transparent via-red-500/50 to-transparent mix-blend-overlay transition-opacity duration-200"
          style={{ 
            opacity: opacity / 100,
            background: 'radial-gradient(circle at 50% 50%, rgba(255, 0, 0, 0.8) 0%, rgba(255, 255, 0, 0.4) 30%, transparent 70%)'
          }}
        ></div>
        
        <span className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md text-white px-2 py-1 rounded text-xs">
          Overlay: {opacity}%
        </span>
      </div>

      <div className="mt-6 flex items-center gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
        <span className="text-sm font-medium text-slate-600 whitespace-nowrap">Heatmap Intensity</span>
        <input 
          type="range" 
          min="0" 
          max="100" 
          value={opacity} 
          onChange={(e) => setOpacity(parseInt(e.target.value))}
          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-medical-600"
          style={{
            background: `linear-gradient(to right, #14b8a6 ${opacity}%, #e2e8f0 ${opacity}%)`
          }}
        />
      </div>
    </div>
  );
}
