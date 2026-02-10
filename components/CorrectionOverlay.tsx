
import React from 'react';
import { Sparkles, X, CheckCircle2, AlertCircle, RefreshCcw } from 'lucide-react';
import { PromptAnalysis } from '../types';

interface CorrectionOverlayProps {
  analysis: PromptAnalysis;
  onClose: () => void;
  onApply: (refined: string) => void;
}

const CorrectionOverlay: React.FC<CorrectionOverlayProps> = ({ analysis, onClose, onApply }) => {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-sm">
      <div className="w-full max-w-2xl glass-panel rounded-3xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
        <div className="p-6 border-b border-white/5 flex items-center justify-between bg-gradient-to-r from-blue-500/10 to-purple-500/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
              <Sparkles className="text-blue-400 w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-display font-bold">AI Analysis Report</h2>
              <p className="text-xs text-slate-400">Optimization engine v2.0</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        <div className="p-8 space-y-8">
          <div className="flex items-center gap-8">
            <div className="flex-1 flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
              <div className="relative w-16 h-16 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-slate-800" />
                  <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="4" fill="transparent" 
                    strokeDasharray={175.92} strokeDashoffset={175.92 - (175.92 * analysis.score) / 100}
                    className="text-blue-500 transition-all duration-1000 ease-out" 
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center font-bold text-lg">{analysis.score}</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-300">Prompt Strength</p>
                <p className="text-xs text-slate-500">Based on clarity & structure</p>
              </div>
            </div>
            <div className="flex-1 p-4 rounded-2xl bg-white/5 border border-white/5">
              <p className="text-sm font-semibold text-slate-300">Target Model</p>
              {/* Fix: Use compatibility[0] instead of non-existent detectedModelTarget */}
              <p className="text-lg font-bold text-blue-400">{analysis.compatibility[0] || 'Universal'}</p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-yellow-500" />
              Observations
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {analysis.suggestions.map((s, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-slate-300 p-2 rounded-lg bg-white/5">
                  <CheckCircle2 className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              Optimized Version
            </h3>
            <div className="p-5 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-100 text-sm leading-relaxed font-light italic">
              "{analysis.refinedPrompt}"
            </div>
          </div>
        </div>

        <div className="p-6 bg-slate-900/50 border-t border-white/5 flex gap-3">
          <button 
            onClick={() => onApply(analysis.refinedPrompt)}
            className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20"
          >
            Apply Refinement
          </button>
          <button 
            onClick={onClose}
            className="px-6 bg-white/5 hover:bg-white/10 text-slate-300 font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
          >
            Keep Original
          </button>
        </div>
      </div>
    </div>
  );
};

export default CorrectionOverlay;
