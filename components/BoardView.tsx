
import React, { useState } from 'react';
import { Category, PromptEntry } from '../types';
import { Fingerprint, Zap, Brain, Sparkles, MapPin, GripVertical, UserPlus } from 'lucide-react';

interface BoardViewProps {
  prompts: PromptEntry[];
  onMovePrompt: (promptId: string, newCategory: Category) => void;
  onOpenPrompt: (prompt: PromptEntry) => void;
}

const BoardView: React.FC<BoardViewProps> = ({ prompts, onMovePrompt, onOpenPrompt }) => {
  const [draggedPromptId, setDraggedPromptId] = useState<string | null>(null);
  const [activeLane, setActiveLane] = useState<Category | null>(null);

  const categories = Object.values(Category);

  const handleDragStart = (e: React.DragEvent, id: string) => {
    setDraggedPromptId(id);
    e.dataTransfer.setData('promptId', id);
    // Visual cue for drag
    e.currentTarget.classList.add('opacity-50');
  };

  const handleDragEnd = (e: React.DragEvent) => {
    setDraggedPromptId(null);
    setActiveLane(null);
    e.currentTarget.classList.remove('opacity-50');
  };

  const handleDragOver = (e: React.DragEvent, category: Category) => {
    e.preventDefault();
    setActiveLane(category);
  };

  const handleDrop = (e: React.DragEvent, category: Category) => {
    e.preventDefault();
    const promptId = e.dataTransfer.getData('promptId');
    if (promptId) {
      onMovePrompt(promptId, category);
    }
    setActiveLane(null);
  };

  return (
    <div className="flex gap-6 overflow-x-auto pb-8 no-scrollbar -mx-6 px-6 min-h-[70vh]">
      {categories.map((cat) => {
        const catPrompts = prompts.filter(p => p.category === cat);
        const isActive = activeLane === cat;

        return (
          <div 
            key={cat}
            onDragOver={(e) => handleDragOver(e, cat)}
            onDragLeave={() => setActiveLane(null)}
            onDrop={(e) => handleDrop(e, cat)}
            className={`flex-shrink-0 w-80 rounded-[2.5rem] transition-all duration-300 flex flex-col ${
              isActive ? 'bg-indigo-50/40 ring-2 ring-indigo-200' : 'bg-white/20'
            } border border-white/40 p-6`}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xs font-bold text-stone-400 uppercase tracking-[0.2em]">{cat}</h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-white/60 text-stone-400 border border-white">
                {catPrompts.length}
              </span>
            </div>

            <div className="flex-1 space-y-4">
              {catPrompts.map((p) => (
                <div 
                  key={p.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, p.id)}
                  onDragEnd={handleDragEnd}
                  onClick={() => onOpenPrompt(p)}
                  className={`bg-white/80 aura-glass p-5 rounded-[2rem] cursor-grab active:cursor-grabbing hover:shadow-lg hover:shadow-indigo-500/5 transition-all group border-white border relative ${p.isLiveEditing ? 'live-editing-pulse' : ''}`}
                >
                  {p.isLiveEditing && (
                    <div className="absolute top-3 right-3 animate-pulse">
                      <UserPlus className="w-3 h-3 text-indigo-500" />
                    </div>
                  )}

                  <div className="flex items-start justify-between mb-3">
                    <h4 className="text-sm font-semibold text-stone-800 leading-tight group-hover:text-indigo-600 transition-colors">
                      {p.title}
                    </h4>
                    <GripVertical className="w-3.5 h-3.5 text-stone-300 group-hover:text-stone-400" />
                  </div>
                  
                  <p className="text-[11px] text-stone-500 line-clamp-2 mb-4 font-light leading-relaxed">
                    {p.content}
                  </p>

                  <div className="flex items-center justify-between pt-3 border-t border-stone-100/50">
                    <div className="flex items-center gap-1.5">
                      <div className="w-5 h-5 rounded-lg bg-stone-100 flex items-center justify-center text-[8px] font-bold text-stone-400">
                        {p.author.charAt(0)}
                      </div>
                      <span className="text-[9px] font-bold text-stone-400 uppercase tracking-widest">{p.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                       <div className="flex items-center gap-1 text-[9px] text-indigo-400 font-bold">
                         <Zap className="w-2.5 h-2.5" /> {p.creativityLevel}%
                       </div>
                    </div>
                  </div>
                </div>
              ))}

              {catPrompts.length === 0 && (
                <div className="flex-1 flex flex-col items-center justify-center py-20 text-center opacity-20">
                   <Sparkles className="w-8 h-8 text-stone-300 mb-3" />
                   <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Awaiting Seeds</p>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default BoardView;
