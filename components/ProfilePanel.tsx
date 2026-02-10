
import React from 'react';
import { User, MapPin, Calendar, Leaf, Heart, X, Settings, ArrowUpRight } from 'lucide-react';
import { UserProfile, PromptEntry } from '../types';

interface ProfilePanelProps {
  user: UserProfile;
  onClose: () => void;
  prompts: PromptEntry[];
}

const ProfilePanel: React.FC<ProfilePanelProps> = ({ user, onClose, prompts }) => {
  const userPrompts = prompts.filter(p => p.authorId === user.id);

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-sm">
      <div className="w-full max-w-4xl h-[85vh] aura-glass rounded-[3rem] overflow-hidden flex flex-col border-white shadow-2xl animate-in fade-in zoom-in duration-500">
        <div className="relative h-48 bg-gradient-to-r from-indigo-100 via-purple-100 to-rose-100 overflow-hidden">
          <div className="absolute inset-0 opacity-30">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0,100 C20,80 50,0 100,0 L100,100 Z" fill="white" />
            </svg>
          </div>
          <button onClick={onClose} className="absolute top-6 right-6 p-2 bg-white/50 hover:bg-white rounded-full transition-all text-stone-600 backdrop-blur-md">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-10 relative no-scrollbar">
          <div className="flex flex-col md:flex-row items-end gap-6 -mt-16 mb-10">
            <div className="w-32 h-32 rounded-[2.5rem] bg-white p-2 shadow-xl relative z-10 border border-stone-100">
              <div className="w-full h-full rounded-[2.2rem] bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-4xl font-display font-bold shadow-inner">
                {user.name.charAt(0)}
              </div>
            </div>
            <div className="flex-1 pb-2">
              <h2 className="text-3xl font-display font-bold text-stone-800">{user.name}</h2>
              <div className="flex flex-wrap items-center gap-4 mt-2 text-stone-500 text-sm">
                <div className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {user.location}</div>
                <div className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> Joined {new Date(user.joinedDate).toLocaleDateString()}</div>
              </div>
            </div>
            <button className="px-6 py-3 rounded-2xl bg-stone-100 text-stone-600 font-bold text-sm hover:bg-stone-200 transition-all border border-white">
              Edit Aura
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 pb-20">
            <div className="space-y-8">
              <div className="p-6 rounded-3xl bg-white border border-stone-100 shadow-sm">
                <h3 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-4">Essence</h3>
                <p className="text-sm text-stone-600 leading-relaxed">{user.bio}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-5 rounded-3xl bg-emerald-50 border border-emerald-100">
                  <Leaf className="w-5 h-5 text-emerald-500 mb-2" />
                  <div className="text-2xl font-display font-bold text-emerald-600">{user.plantedCount}</div>
                  <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Planted</div>
                </div>
                <div className="p-5 rounded-3xl bg-rose-50 border border-rose-100">
                  <Heart className="w-5 h-5 text-rose-500 mb-2" />
                  <div className="text-2xl font-display font-bold text-rose-600">{user.heartsReceived}</div>
                  <div className="text-[10px] font-bold text-rose-400 uppercase tracking-widest">Hearts</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <h3 className="text-lg font-display font-bold text-stone-800 flex items-center gap-3">
                Current Cultivations
                <span className="text-xs font-bold px-2 py-0.5 rounded-lg bg-stone-100 text-stone-400">{userPrompts.length}</span>
              </h3>
              
              {userPrompts.length === 0 ? (
                <div className="p-10 text-center rounded-3xl border border-dashed border-stone-200">
                  <p className="text-stone-400 text-sm">No seeds have been planted in this corner yet.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {userPrompts.map(p => (
                    <div key={p.id} className="p-5 rounded-3xl bg-white border border-stone-100 hover:border-indigo-100 transition-all group cursor-pointer shadow-sm">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="flex gap-2 mb-1">
                            <span className="text-[9px] font-bold uppercase text-stone-400">{p.category}</span>
                            <span className="text-[9px] font-bold uppercase text-stone-400">• {p.tone}</span>
                          </div>
                          <h4 className="font-semibold text-stone-800 group-hover:text-indigo-600 transition-colors">{p.title}</h4>
                        </div>
                        <ArrowUpRight className="w-5 h-5 text-stone-300 group-hover:text-indigo-500 transition-all" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePanel;
