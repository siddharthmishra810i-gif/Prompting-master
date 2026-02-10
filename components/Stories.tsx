
import React from 'react';
import { Sparkles, BookOpen, PenTool, Search, Zap, Plus } from 'lucide-react';

const STORIES = [
  { id: 1, label: 'Creative Day', icon: <PenTool className="w-5 h-5" />, color: 'from-purple-100 to-rose-100' },
  { id: 2, label: 'Deep Logic', icon: <BookOpen className="w-5 h-5" />, color: 'from-blue-100 to-indigo-100' },
  { id: 3, label: 'Research Pro', icon: <Search className="w-5 h-5" />, color: 'from-emerald-100 to-teal-100' },
  { id: 4, label: 'Visual Art', icon: <Sparkles className="w-5 h-5" />, color: 'from-orange-100 to-amber-100' },
  { id: 5, label: 'Automation', icon: <Zap className="w-5 h-5" />, color: 'from-slate-100 to-blue-100' },
];

const Stories: React.FC = () => {
  return (
    <div className="flex items-center gap-6 overflow-x-auto py-8 no-scrollbar -mx-6 px-6">
      {STORIES.map((story) => (
        <div key={story.id} className="flex flex-col items-center gap-3 shrink-0 cursor-pointer group">
          <div className={`w-20 h-20 rounded-[2.2rem] bg-gradient-to-br ${story.color} p-[3px] border-2 border-white transition-all duration-500 group-hover:scale-105 group-hover:-translate-y-1 shadow-sm`}>
             <div className="w-full h-full rounded-[1.8rem] bg-white flex items-center justify-center text-stone-600 shadow-inner">
               {story.icon}
             </div>
          </div>
          <span className="text-[10px] font-bold text-stone-500 uppercase tracking-widest">{story.label}</span>
        </div>
      ))}
      <div className="flex flex-col items-center gap-3 shrink-0 cursor-pointer group">
        <div className="w-20 h-20 rounded-[2.2rem] bg-stone-50 border-2 border-dashed border-stone-200 flex items-center justify-center text-stone-300 transition-all group-hover:border-stone-400 group-hover:text-stone-500">
           <Plus className="w-6 h-6" />
        </div>
        <span className="text-[10px] font-bold text-stone-300 uppercase tracking-widest">Suggest</span>
      </div>
    </div>
  );
};

export default Stories;
