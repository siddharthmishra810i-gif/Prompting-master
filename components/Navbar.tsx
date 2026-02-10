
import React from 'react';
import { Flower2, Search, Leaf, Library, UserCircle2 } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl aura-glass rounded-3xl px-6 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-purple-600 border border-white">
            <Flower2 className="w-6 h-6" />
          </div>
          <div className="hidden sm:block">
            <span className="text-xl font-display font-bold tracking-tight text-slate-800">
              Aura<span className="aura-gradient-text">Prompt</span>
            </span>
          </div>
        </div>

        <div className="flex-1 max-w-md mx-6 hidden md:flex items-center bg-stone-100/50 rounded-2xl px-4 py-2 border border-white/50 focus-within:ring-2 ring-purple-100 transition-all">
          <Search className="w-4 h-4 text-stone-400" />
          <input 
            type="text" 
            placeholder="Discover wisdom in the garden..." 
            className="bg-transparent border-none outline-none text-sm px-3 w-full text-stone-600 placeholder-stone-400"
          />
        </div>

        <div className="flex items-center gap-4 sm:gap-6">
          <button className="text-stone-500 hover:text-indigo-600 transition-colors flex items-center gap-2 px-2 py-1">
            <Leaf className="w-4 h-4" />
            <span className="text-xs font-semibold uppercase tracking-wider hidden sm:inline">The Feed</span>
          </button>
          <button className="text-stone-500 hover:text-indigo-600 transition-colors flex items-center gap-2 px-2 py-1">
            <Library className="w-4 h-4" />
            <span className="text-xs font-semibold uppercase tracking-wider hidden sm:inline">Archives</span>
          </button>
          <div className="w-9 h-9 rounded-2xl bg-stone-100 border border-white flex items-center justify-center cursor-pointer hover:bg-stone-200 transition-all">
            <UserCircle2 className="w-5 h-5 text-stone-500" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
