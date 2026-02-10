
import React, { useState } from 'react';
import { Heart, MapPin, Copy, Check, Share2, Sparkles, Brain, Zap, Fingerprint, UserPlus } from 'lucide-react';
import { PromptEntry } from '../types';

interface PromptCardProps {
  prompt: PromptEntry;
  isTop?: boolean;
  onOpen?: (prompt: PromptEntry) => void;
}

const PromptCard: React.FC<PromptCardProps> = ({ prompt, isTop, onOpen }) => {
  const [copied, setCopied] = useState(false);
  const [hearted, setHearted] = useState(false);
  const [showSpark, setShowSpark] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(prompt.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClick = () => {
    setShowSpark(true);
    // Allow animation to play before triggering the full open
    setTimeout(() => {
      setShowSpark(false);
      onOpen?.(prompt);
    }, 450);
  };

  const getToneColor = (tone: string) => {
    switch (tone) {
      case 'Calm': return 'bg-blue-50/50 text-blue-500 border-blue-100';
      case 'Creative': return 'bg-purple-50/50 text-purple-500 border-purple-100';
      case 'Assertive': return 'bg-orange-50/50 text-orange-500 border-orange-100';
      case 'Poetic': return 'bg-rose-50/50 text-rose-500 border-rose-100';
      case 'Technical': return 'bg-emerald-50/50 text-emerald-500 border-emerald-100';
      default: return 'bg-stone-50/50 text-stone-500 border-stone-100';
    }
  };

  return (
    <div 
      onClick={handleClick}
      className={`tilt-card aura-glass group relative overflow-hidden rounded-[2.5rem] p-8 transition-all duration-500 cursor-pointer 
        ${isTop ? 'float-top ring-1 ring-indigo-200/50' : ''} 
        ${prompt.isLiveEditing ? 'live-editing-pulse' : ''}
        bg-white/40 hover:bg-white/60`}
    >
      {/* Dynamic Background Glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-br from-transparent via-[var(--mood-orb-1)] to-transparent glow-shift pointer-events-none" style={{ filter: 'blur(40px)', zIndex: -1 }}></div>

      {/* Real-time Indicator Badge */}
      {prompt.isLiveEditing && (
        <div className="absolute top-8 left-8 z-10">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 border border-stone-100 shadow-sm">
            <UserPlus className="w-3 h-3 text-indigo-500" />
            <span className="text-[8px] font-bold text-indigo-600 uppercase tracking-widest">Live Editing</span>
          </div>
        </div>
      )}

      {/* Spark Animation Overlay */}
      {showSpark && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
          <Sparkles className="w-20 h-20 text-indigo-400 spark-effect" />
        </div>
      )}

      <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        <Sparkles className="w-6 h-6 text-indigo-300 animate-pulse" />
      </div>

      <div className={`flex items-start justify-between mb-5 ${prompt.isLiveEditing ? 'pt-8' : ''}`}>
        <div className="flex flex-col gap-2">
          <div className="flex gap-2">
            <span className="inline-block px-3 py-1 rounded-full bg-white/90 text-stone-500 text-[9px] font-bold uppercase tracking-[0.1em] border border-stone-100">
              {prompt.category}
            </span>
            <span className={`inline-block px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-[0.1em] border ${getToneColor(prompt.tone)}`}>
              {prompt.tone}
            </span>
          </div>
          <h3 className="text-xl font-display font-semibold text-stone-800 leading-tight group-hover:aura-gradient-text transition-all duration-300">
            {prompt.title}
          </h3>
        </div>
        <button 
          onClick={handleCopy}
          className="w-10 h-10 flex items-center justify-center rounded-2xl bg-white border border-stone-100 text-stone-400 hover:text-indigo-600 hover:border-indigo-100 transition-all shadow-sm active:scale-90"
        >
          {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
        </button>
      </div>

      <div className="relative mb-6">
        <p className="text-stone-600 text-sm leading-relaxed font-light line-clamp-4">
          {prompt.content}
        </p>
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-white/20 to-transparent"></div>
      </div>

      {/* Visual Prompt DNA */}
      <div className="mb-6 space-y-3">
        <div className="flex items-center justify-between text-[9px] font-bold text-stone-400 uppercase tracking-widest">
          <div className="flex items-center gap-1.5"><Fingerprint className="w-3 h-3" /> Aura DNA</div>
          <div className="flex gap-4">
             <div className="flex items-center gap-1"><Zap className="w-2.5 h-2.5" /> {prompt.creativityLevel}%</div>
             <div className="flex items-center gap-1"><Brain className="w-2.5 h-2.5" /> {prompt.structureLevel}%</div>
          </div>
        </div>
        <div className="flex gap-1 h-1.5">
          <div className="flex-[2] bg-indigo-200/50 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-500/50" style={{ width: `${prompt.structureLevel}%` }}></div>
          </div>
          <div className="flex-[3] bg-purple-200/50 rounded-full overflow-hidden">
            <div className="h-full bg-purple-500/50" style={{ width: `${prompt.creativityLevel}%` }}></div>
          </div>
          <div className="flex-[1] bg-orange-200/50 rounded-full overflow-hidden">
             <div className="h-full bg-orange-500/50" style={{ width: '100%' }}></div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-6 border-t border-stone-100/50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-2xl bg-stone-50 flex items-center justify-center border border-white">
            <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">{prompt.author.charAt(0)}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-stone-700">{prompt.author}</span>
            <div className="flex items-center gap-1 text-[10px] text-stone-400">
              <MapPin className="w-2.5 h-2.5" />
              {prompt.location}
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={(e) => { e.stopPropagation(); setHearted(!hearted); }}
            className={`flex items-center gap-1.5 transition-all glow-heart ${hearted ? 'text-rose-500 scale-110' : 'text-stone-400 hover:text-rose-500'}`}
          >
            <Heart className={`w-4 h-4 ${hearted ? 'fill-current' : ''}`} />
            <span className="text-xs font-medium">{prompt.hearts + (hearted ? 1 : 0)}</span>
          </button>
          <button className="text-stone-400 hover:text-indigo-500 transition-colors" onClick={(e) => e.stopPropagation()}>
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PromptCard;
