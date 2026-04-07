import React from 'react';
import { Activity, Menu, History, UploadCloud, Info } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card bg-white/90 border-b border-slate-200/50 backdrop-blur-md rounded-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-medical-500 rounded-lg text-white">
              <Activity size={24} />
            </div>
            <span className="font-bold text-xl text-slate-800 tracking-tight">Derm<span className="text-medical-600">AI</span></span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="flex items-center gap-2 text-medical-600 font-medium bg-medical-50 px-3 py-2 rounded-lg transition-colors">
              <UploadCloud size={18} />
              <span>Scan</span>
            </a>
            <a href="#" className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors">
              <History size={18} />
              <span>History</span>
            </a>
            <a href="#" className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors">
              <Info size={18} />
              <span>About</span>
            </a>
          </div>
          <div className="md:hidden flex items-center">
            <button className="text-slate-500 hover:text-slate-800">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
