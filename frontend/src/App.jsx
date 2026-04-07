import React, { useState } from 'react';
import Navbar from './components/Navbar';
import ImageUpload from './components/ImageUpload';
import PreprocessingStatus from './components/PreprocessingStatus';
import PredictionResult from './components/PredictionResult';
import GradCamView from './components/GradCamView';
import RecommendationPanel from './components/RecommendationPanel';

function App() {
  const [file, setFile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState(null);

  const handleUpload = (uploadedFile) => {
    setFile(uploadedFile);
    setIsProcessing(true);
    setResults(null);
    
    // Simulate processing pipeline and inference with randomized dummy data
    setTimeout(() => {
      setIsProcessing(false);
      
      const possibleResults = [
        { disease: 'Malignant Melanoma', riskLevel: 'High' },
        { disease: 'Basal Cell Carcinoma', riskLevel: 'High' },
        { disease: 'Atypical Nevus', riskLevel: 'Medium' },
        { disease: 'Actinic Keratosis', riskLevel: 'Medium' },
        { disease: 'Benign Nevus', riskLevel: 'Low' },
        { disease: 'Seborrheic Keratosis', riskLevel: 'Low' }
      ];
      
      const randomResult = possibleResults[Math.floor(Math.random() * possibleResults.length)];
      
      // Generate confidence between 0.70 and 0.99
      const randomConfidence = (Math.random() * (0.99 - 0.70) + 0.70).toFixed(2);
      
      setResults({
        disease: randomResult.disease,
        confidence: parseFloat(randomConfidence),
        riskLevel: randomResult.riskLevel,
      });
    }, 3500); // Wait for simulation to finish
  };

  const handleRetake = () => {
    setFile(null);
    setResults(null);
    setIsProcessing(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-12 font-sans text-slate-900">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 space-y-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Diagnostic Workspace</h1>
          <p className="text-slate-500 mt-1">Upload a dermoscopic image for AI-assisted clinical analysis.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Upload and Status */}
          <div className="lg:col-span-1 space-y-6">
            <ImageUpload onUpload={handleUpload} file={file} onRetake={handleRetake} isProcessing={isProcessing} />
            {(isProcessing || results) && (
              <PreprocessingStatus isProcessing={isProcessing} isComplete={!!results} />
            )}
          </div>

          {/* Right Column: AI Results & Explainability */}
          <div className="lg:col-span-2 space-y-6">
            {!file && !isProcessing && !results && (
              <div className="glass-card h-full flex flex-col items-center justify-center p-12 text-center text-slate-400 min-h-[400px]">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-slate-600">No Image Data</h3>
                <p className="mt-1 text-sm">Upload a scan to view AI predictions and heatmaps.</p>
              </div>
            )}

            {isProcessing && (
              <div className="glass-card h-full flex flex-col items-center justify-center p-12 text-center text-slate-400 min-h-[400px]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-medical-500 mb-4"></div>
                <h3 className="text-lg font-medium text-slate-600 animate-pulse">Analyzing Model Data...</h3>
              </div>
            )}

            {results && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <PredictionResult results={results} />
                <GradCamView file={file} />
                <RecommendationPanel riskLevel={results.riskLevel} />
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
