
import React, { useState } from 'react';
import { Sliders, RefreshCw, Sparkles, Wand2, X } from 'lucide-react';

interface PlaygroundProps {
  onClose: () => void;
}

const Playground: React.FC<PlaygroundProps> = ({ onClose }) => {
  const [creativity, setCreativity] = useState(70);
  const [strictness, setStrictness] = useState(40);
  const [verbosity, setVerbosity] = useState(50);
  const [testPrompt, setTestPrompt] = useState('');

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-md">
      <div className="w-full max-w-4xl aura-glass rounded-[3.5rem] overflow-hidden flex flex-col md:flex-row border-white shadow-2xl animate-in fade-in slide-in-from-bottom-10 duration-700">
        <div className="md:w-1/3 bg-stone-50/50 p-10 space-y-10 border-r border-stone-100">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 rounded-2xl bg-indigo-500 text-white flex items-center justify-center shadow-lg shadow-indigo-500/20"><Sliders className="w-5 h-5" /></div>
             <h2 className="text-xl font-display font-bold text-stone-800">Playground</h2>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex justify-between text-[10px] font-bold text-stone-400 uppercase tracking-widest">
                <span>Creativity</span>
                <span>{creativity}%</span>
              </div>
              <input type="range" value={creativity} onChange={e => setCreativity(Number(e.target.value))} className="w-full h-1.5 bg-stone-200 rounded-full appearance-none accent-indigo-500 cursor-pointer" />
            </div>
            <div className="space-y-4">
              <div className="flex justify-between text-[10px] font-bold text-stone-400 uppercase tracking-widest">
                <span>Strictness</span>
                <span>{strictness}%</span>
              </div>
              <input type="range" value={strictness} onChange={e => setStrictness(Number(e.target.value))} className="w-full h-1.5 bg-stone-200 rounded-full appearance-none accent-purple-500 cursor-pointer" />
            </div>
            <div className="space-y-4">
              <div className="flex justify-between text-[10px] font-bold text-stone-400 uppercase tracking-widest">
                <span>Verbosity</span>
                <span>{verbosity}%</span>
              </div>
              <input type="range" value={verbosity} onChange={e => setVerbosity(Number(e.target.value))} className="w-full h-1.5 bg-stone-200 rounded-full appearance-none accent-emerald-500 cursor-pointer" />
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-indigo-50 border border-indigo-100 flex items-start gap-3">
             <Sparkles className="w-4 h-4 text-indigo-400 mt-1 shrink-0" />
             <p className="text-[11px] text-indigo-600 font-medium leading-relaxed italic">"The playground is a risk-free sanctuary. Adjust sliders to see how they might influence the AI's mind."</p>
          </div>
        </div>

        <div className="flex-1 p-10 flex flex-col space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-stone-400 uppercase tracking-[0.2em]">Sandbox Area</h3>
            <button onClick={onClose} className="p-2 hover:bg-stone-100 rounded-full transition-colors text-stone-400"><X className="w-5 h-5" /></button>
          </div>

          <textarea 
            value={testPrompt}
            onChange={e => setTestPrompt(e.target.value)}
            placeholder="Type or paste a prompt to experiment..."
            className="flex-1 w-full bg-white border border-stone-100 rounded-[2.5rem] p-8 outline-none focus:border-indigo-100 transition-all text-stone-600 text-sm leading-relaxed resize-none shadow-sm"
          />

          <div className="flex gap-4">
             <button className="flex-1 h-16 bg-stone-800 text-white rounded-[1.5rem] font-bold flex items-center justify-center gap-3 hover:bg-stone-900 transition-all shadow-xl shadow-stone-800/10">
               <RefreshCw className="w-5 h-5" /> Simulate Response
             </button>
             <button className="px-8 h-16 bg-white border border-stone-100 text-stone-600 rounded-[1.5rem] font-bold flex items-center justify-center gap-3 hover:bg-stone-50 transition-all">
               <Wand2 className="w-5 h-5" /> Auto-Tune
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Playground;
