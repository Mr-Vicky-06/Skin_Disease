import React, { useCallback, useState } from 'react';
import { UploadCloud, Image as ImageIcon, X, RefreshCw } from 'lucide-react';

export default function ImageUpload({ onUpload, file, onRetake, isProcessing }) {
  const [isDragging, setIsDragging] = useState(false);
  
  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.type.startsWith('image/')) {
        const fileUrl = URL.createObjectURL(droppedFile);
        onUpload({ file: droppedFile, url: fileUrl });
      }
    }
  }, [onUpload]);

  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      const fileUrl = URL.createObjectURL(selectedFile);
      onUpload({ file: selectedFile, url: fileUrl });
    }
  };

  if (file) {
    return (
      <div className="glass-card overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-white/50">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2">
            <ImageIcon size={18} className="text-medical-500" />
            Patient Scan
          </h2>
          {!isProcessing && (
            <button 
              onClick={onRetake}
              className="text-sm flex items-center gap-1 text-slate-500 hover:text-medical-600 transition-colors px-2 py-1 rounded-md hover:bg-slate-100"
            >
              <RefreshCw size={14} /> Retake
            </button>
          )}
        </div>
        <div className="relative group bg-slate-100 flex justify-center items-center min-h-[300px]">
          <img 
            src={file.url} 
            alt="Uploaded scan" 
            className="max-h-[400px] object-contain"
          />
          {isProcessing && (
            <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex flex-col items-center justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-medical-500 mb-3"></div>
              <span className="font-medium text-slate-700">Analyzing...</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card p-6">
      <h2 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
        <UploadCloud size={20} className="text-medical-500" />
        Upload Scan
      </h2>
      <div 
        className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 ${
          isDragging ? 'border-medical-500 bg-medical-50/50 scale-[1.02]' : 'border-slate-300 hover:border-medical-400 hover:bg-slate-50'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <div className="flex flex-col items-center justify-center">
          <div className={`p-4 rounded-full mb-4 ${isDragging ? 'bg-medical-100 text-medical-600' : 'bg-slate-100 text-slate-500'}`}>
            <UploadCloud size={32} />
          </div>
          <h3 className="text-lg font-medium text-slate-800 mb-1">Drag and drop scan here</h3>
          <p className="text-sm text-slate-500 mb-6">Supports JPG, PNG (Max 10MB)</p>
          
          <label className="cursor-pointer bg-medical-600 hover:bg-medical-700 text-white px-6 py-2.5 rounded-lg font-medium transition-colors shadow-sm shadow-medical-500/30">
            Browse Files
            <input 
              type="file" 
              className="hidden" 
              accept="image/jpeg, image/png" 
              onChange={handleChange} 
            />
          </label>
        </div>
      </div>
    </div>
  );
}
