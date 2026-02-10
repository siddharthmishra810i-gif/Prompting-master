
import React from 'react';
import { Sparkles, X, HeartHandshake, Zap, Smile, BookOpen, Wand2 } from 'lucide-react';
import { PromptAnalysis } from '../types';

interface MentorOverlayProps {
  analysis: PromptAnalysis;
  onClose: () => void;
  onApply: (refined: string) => void;
}

const MentorOverlay: React.FC<MentorOverlayProps> = ({ analysis, onClose, onApply }) => {
  const getScoreColor = (score: number) => {
    if (score > 80) return 'text-emerald-500';
    if (score > 50) return 'text-indigo-500';
    return 'text-orange-400';
  };

  const getScoreBg = (score: number) => {
    if (score > 80) return 'bg-emerald-500';
    if (score > 50) return 'bg-indigo-500';
    return 'bg-orange-400';
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-md">
      <div className="w-full max-w-2xl aura-glass rounded-[3rem] overflow-hidden animate-in fade-in zoom-in duration-500 border-white">
        <div className="p-8 pb-4 border-b border-stone-100 flex items-center justify-between bg-gradient-to-br from-indigo-50/50 to-rose-50/50">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-[1.5rem] bg-white shadow-sm flex items-center justify-center text-indigo-500 border border-indigo-50">
              <Sparkles className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-2xl font-display font-bold text-stone-800">Prompt Mentorship</h2>
              <p className="text-sm text-stone-500 font-medium">A mindful reflection on your idea</p>
            </div>
          </div>
          <button onClick={onClose} className="p-3 hover:bg-stone-100 rounded-full transition-colors text-stone-400">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-10 space-y-10 max-h-[70vh] overflow-y-auto no-scrollbar">
          {/* Wellness Summary */}
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-1 flex flex-col items-center justify-center p-8 rounded-[2rem] bg-stone-50/50 border border-white">
              <div className="relative w-24 h-24 mb-4">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="48" cy="48" r="44" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-stone-100" />
                  <circle cx="48" cy="48" r="44" stroke="currentColor" strokeWidth="8" fill="transparent" 
                    strokeDasharray={276.46} strokeDashoffset={276.46 - (276.46 * analysis.score) / 100}
                    className={`${getScoreColor(analysis.score)} transition-all duration-1000 ease-out`} 
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className={`text-2xl font-bold ${getScoreColor(analysis.score)}`}>{analysis.score}%</span>
                  <span className="text-[10px] text-stone-400 font-bold tracking-widest uppercase">Health</span>
                </div>
              </div>
              <p className="text-sm font-semibold text-stone-700">Aura Strength</p>
            </div>

            <div className="flex-[2] space-y-4">
              <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-widest">
                <HeartHandshake className="w-4 h-4" />
                Mentor's Reflection
              </div>
              <p className="text-stone-600 text-sm leading-relaxed italic">
                "{analysis.mentorFeedback}"
              </p>
            </div>
          </div>

          {/* Points for Growth */}
          <div className="space-y-6">
            <h3 className="text-xs font-bold text-stone-400 uppercase tracking-[0.2em] flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Cultivation Points
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {analysis.suggestions.map((s, idx) => (
                <div key={idx} className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-stone-100 shadow-sm transition-all hover:border-indigo-100">
                  <div className="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-500 flex items-center justify-center shrink-0 mt-0.5">
                    <Zap className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs text-stone-600 font-medium leading-relaxed">{s}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Refined Path */}
          <div className="space-y-6">
            <h3 className="text-xs font-bold text-stone-400 uppercase tracking-[0.2em] flex items-center gap-2">
              <Wand2 className="w-4 h-4" />
              A Refined Vision
            </h3>
            <div className="p-8 rounded-[2rem] bg-gradient-to-br from-indigo-500 to-purple-600 text-white text-sm leading-relaxed font-light shadow-xl shadow-indigo-500/20 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Sparkles className="w-20 h-20" />
              </div>
              <p className="relative z-10 italic">"{analysis.refinedPrompt}"</p>
            </div>
          </div>

          {/* Compatibility */}
          <div className="flex flex-wrap gap-2">
            <span className="text-xs font-bold text-stone-400 mr-2 uppercase tracking-widest mt-1">Grows well in:</span>
            {analysis.compatibility.map((c) => (
              <span key={c} className="px-3 py-1 rounded-full bg-stone-100 text-stone-500 text-[10px] font-bold border border-white">
                {c}
              </span>
            ))}
          </div>
        </div>

        <div className="p-10 bg-stone-50/80 border-t border-stone-100 flex flex-col sm:flex-row gap-4">
          <button 
            onClick={() => onApply(analysis.refinedPrompt)}
            className="flex-1 bg-stone-800 hover:bg-stone-900 text-white font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-3 shadow-lg shadow-stone-800/10 active:scale-[0.98]"
          >
            Apply Wisdom <Smile className="w-5 h-5" />
          </button>
          <button 
            onClick={onClose}
            className="px-8 py-4 bg-white hover:bg-stone-100 text-stone-500 font-bold rounded-2xl border border-stone-200 transition-all active:scale-[0.98]"
          >
            Keep Original
          </button>
        </div>
      </div>
    </div>
  );
};

export default MentorOverlay;
