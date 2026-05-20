
import React, { useState, useEffect, useMemo, useCallback } from 'react';
/* Added missing Layout icon for the Board view */
import { Plus, SlidersHorizontal, ArrowRight, Loader2, Sparkles, AlertCircle, Flower, Wind, Palette, PenTool, BrainCircuit, Zap, Leaf, Search, Globe, Library, UserCircle2, ExternalLink, X, Heart, Flame, MessageSquare, Headphones, Moon, Smile, Compass, FlaskConical, Snowflake, Sun, Volume2, CloudRain, Music, Fingerprint, Share2, Layout, UserPlus, Users, RefreshCcw } from 'lucide-react';
import { Category, PromptEntry, PromptAnalysis, EmotionalTone, UserProfile, GroundingSource, Mood, Season } from './types';
import Navbar from './components/Navbar';
import PromptCard from './components/PromptCard';
import MentorOverlay from './components/MentorOverlay';
import ChatBot from './components/ChatBot';
import ProfilePanel from './components/ProfilePanel';
import Stories from './components/Stories';
import Playground from './components/Playground';
import BoardView from './components/BoardView';
import { analyzeAndMentorPrompt, searchGroundingInformation } from './services/geminiService';

const MOCK_USER: UserProfile = {
  id: 'u1',
  name: 'Gaia Cultivator',
  bio: 'Searching for the intersection of human empathy and silicon logic. Passionate about sustainability and LLM ethics.',
  location: 'Earth, Orbit',
  joinedDate: Date.now() - 30 * 24 * 60 * 60 * 1000,
  plantedCount: 5,
  heartsReceived: 1250,
  avatarSeed: 'gaia'
};

const MOCK_PROMPTS: PromptEntry[] = [
  {
    id: '1',
    title: 'Serene Code Architect',
    content: 'Explain the principles of Clean Architecture as if you were a gardener describing the layout of a sustainable permaculture sanctuary. Focus on how layers interact like soil, roots, and canopy.',
    category: Category.TECHNICAL,
    author: 'Elena_V',
    authorId: 'u2',
    location: 'Kyoto, JP',
    createdAt: Date.now() - 3600000,
    hearts: 142,
    tags: ['coding', 'mindful', 'architecture'],
    tone: 'Poetic',
    creativityLevel: 85,
    structureLevel: 90,
    isLiveEditing: true
  },
  {
    id: '2',
    title: 'Ethereal Landscape Dreams',
    content: 'A hyper-realistic view of a crystalline waterfall in a forest made of purple glass, golden hour lighting, cinematic atmosphere. The water reflects fractals of shifting light.',
    category: Category.VISUALS,
    author: 'PixelSage',
    authorId: 'u3',
    location: 'Copenhagen, DK',
    createdAt: Date.now() - 7200000,
    hearts: 489,
    tags: ['midjourney', 'art', 'glass'],
    tone: 'Creative',
    creativityLevel: 95,
    structureLevel: 30
  },
  {
    id: '3',
    title: 'The Stoic Strategist',
    content: 'Analyze this business conflict through the lens of Marcus Aurelius. Provide actionable advice for long-term emotional stability. Focus on what is within control.',
    category: Category.STRATEGY,
    author: 'InnerCircle',
    authorId: 'u4',
    location: 'Rome, IT',
    createdAt: Date.now() - 15000000,
    hearts: 98,
    tags: ['business', 'stoicism', 'strategy'],
    tone: 'Calm',
    creativityLevel: 40,
    structureLevel: 80,
    isLiveEditing: true
  },
  {
    id: '4',
    title: 'Autonomous Agent Weaver',
    content: 'Define a task decomposition protocol for a multi-agent system where one agent acts as a creative architect and the other as a critical inspector. Use feedback loops for refinement.',
    category: Category.TECHNICAL,
    author: 'AgentX',
    authorId: 'u5',
    location: 'Silicon Valley, US',
    createdAt: Date.now() - 120000,
    hearts: 56,
    tags: ['agents', 'automation', 'logic'],
    tone: 'Technical',
    creativityLevel: 60,
    structureLevel: 95
  },
  {
    id: '5',
    title: 'Quantum Poetry Bridge',
    content: 'Write a poem about the feeling of being in two places at once, using metaphors from quantum entanglement and early morning fog. The words should oscillate between presence and absence.',
    category: Category.CREATIVE,
    author: 'Nebula',
    authorId: 'u6',
    location: 'Reykjavík, IS',
    createdAt: Date.now() - 86400000,
    hearts: 832,
    tags: ['poetry', 'quantum', 'emotion'],
    tone: 'Poetic',
    creativityLevel: 90,
    structureLevel: 20
  }
];

type ActiveView = 'Home' | 'Library' | 'Popular' | 'New' | 'Trending' | 'Board';
type TimeFilter = 'Today' | 'This Week' | 'All Time';

const App: React.FC = () => {
  const [prompts, setPrompts] = useState<PromptEntry[]>(MOCK_PROMPTS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isPlaygroundOpen, setIsPlaygroundOpen] = useState(false);
  const [selectedPrompt, setSelectedPrompt] = useState<PromptEntry | null>(null);
  const [activeView, setActiveView] = useState<ActiveView>('Home');
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('All Time');
  const [currentMood, setCurrentMood] = useState<Mood>('Calm');
  const [isAudioOn, setIsAudioOn] = useState(false);
  const [audioScene, setAudioScene] = useState<'rain' | 'keyboard' | 'chimes'>('chimes');
  const [manualSeason, setManualSeason] = useState<Season | null>(null);
  
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newCategory, setNewCategory] = useState<Category>(Category.CREATIVE);
  const [newTone, setNewTone] = useState<EmotionalTone>('Creative');
  
  const [analyzing, setAnalyzing] = useState(false);
  const [mentorResult, setMentorResult] = useState<PromptAnalysis | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [achievement, setAchievement] = useState<string | null>(null);
  const [isTagFilterOpen, setIsTagFilterOpen] = useState(false);

  // Derive unique tags
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    prompts.forEach(p => p.tags.forEach(t => tags.add(t)));
    return Array.from(tags).sort();
  }, [prompts]);

  // Season Detection with Manual Override
  const currentSeason = useMemo((): Season => {
    if (manualSeason) return manualSeason;
    const month = new Date().getMonth();
    if (month >= 2 && month <= 4) return 'spring';
    if (month >= 5 && month <= 7) return 'summer';
    if (month >= 8 && month <= 10) return 'autumn';
    return 'winter';
  }, [manualSeason]);

  useEffect(() => {
    document.body.className = `mood-${currentMood.toLowerCase()} season-${currentSeason}`;
  }, [currentMood, currentSeason]);

  const showAchievement = useCallback((msg: string) => {
    setAchievement(msg);
    setTimeout(() => setAchievement(null), 4000);
  }, []);

  const handlePost = async () => {
    if (!newContent || !newTitle) return;
    setAnalyzing(true);
    const analysis = await analyzeAndMentorPrompt(newContent, newTone);
    setAnalyzing(false);
    setMentorResult(analysis);
  };

  const finalizePost = (content: string) => {
    const newEntry: PromptEntry = {
      id: Math.random().toString(36).substr(2, 9),
      title: newTitle,
      content: content,
      category: newCategory,
      author: MOCK_USER.name,
      authorId: MOCK_USER.id,
      location: MOCK_USER.location,
      createdAt: Date.now(),
      hearts: 0,
      tags: ['fresh', newCategory.toLowerCase().replace(' ', '')],
      tone: newTone,
      creativityLevel: Math.floor(Math.random() * 100),
      structureLevel: Math.floor(Math.random() * 100),
    };
    setPrompts([newEntry, ...prompts]);
    setNewTitle('');
    setNewContent('');
    setIsModalOpen(false);
    setMentorResult(null);
    showAchievement("Your idea has evolved 🌱");
  };

  const handleMovePrompt = (promptId: string, newCategory: Category) => {
    setPrompts(prev => prev.map(p => p.id === promptId ? { ...p, category: newCategory } : p));
    showAchievement(`Prompt relocated to ${newCategory} 🌿`);
  };

  const filteredPrompts = useMemo(() => {
    let list = [...prompts];
    const now = Date.now();
    if (timeFilter === 'Today') list = list.filter(p => now - p.createdAt < 24 * 60 * 60 * 1000);
    else if (timeFilter === 'This Week') list = list.filter(p => now - p.createdAt < 7 * 24 * 60 * 60 * 1000);

    if (activeView === 'Library' || activeView === 'Popular') list = list.sort((a, b) => b.hearts - a.hearts);
    else if (activeView === 'New') list = list.sort((a, b) => b.createdAt - a.createdAt);
    else if (activeView === 'Trending') {
      list = list.filter(p => now - p.createdAt < 7 * 24 * 60 * 60 * 1000).sort((a, b) => b.hearts - a.hearts);
    }

    let filtered = selectedCategory === 'All' ? list : list.filter(p => p.category === selectedCategory);
    
    if (selectedTags.length > 0) {
      filtered = filtered.filter(p => selectedTags.some(tag => p.tags.includes(tag)));
    }
    
    return filtered;
  }, [prompts, selectedCategory, selectedTags, activeView, timeFilter]);

  const seasonalIcon = {
    spring: <Flower className="w-5 h-5 text-rose-300" />,
    summer: <Sun className="w-5 h-5 text-amber-300" />,
    autumn: <Leaf className="w-5 h-5 text-orange-400" />,
    winter: <Snowflake className="w-5 h-5 text-blue-300" />,
  }[currentSeason];

  return (
    <div className="min-h-screen pb-32">
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-6xl aura-glass rounded-[2rem] px-6 py-3 border-white transition-all duration-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveView('Home')}>
            <div className="w-10 h-10 rounded-[1.2rem] bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-purple-600 border border-white">
              <Flower className="w-6 h-6" />
            </div>
            <div className="hidden lg:block">
              <span className="text-xl font-display font-bold tracking-tight text-slate-800">Aura<span className="aura-gradient-text">Prompt</span></span>
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-3">
            <button onClick={() => setActiveView('Home')} className={`transition-all px-4 py-2 rounded-2xl text-[11px] font-bold uppercase tracking-wider ${activeView === 'Home' ? 'bg-indigo-50 text-indigo-600' : 'text-stone-500 hover:text-indigo-600'}`}>Home</button>
            <button onClick={() => setActiveView('Library')} className={`transition-all px-4 py-2 rounded-2xl text-[11px] font-bold uppercase tracking-wider ${activeView === 'Library' ? 'bg-indigo-50 text-indigo-600' : 'text-stone-500 hover:text-indigo-600'}`}>Library</button>
            <button onClick={() => setActiveView('Board')} className={`transition-all px-4 py-2 rounded-2xl text-[11px] font-bold uppercase tracking-wider ${activeView === 'Board' ? 'bg-indigo-50 text-indigo-600' : 'text-stone-500 hover:text-indigo-600'} flex items-center gap-2`}>
              <Layout className="w-4 h-4" /> Board
            </button>
            <button onClick={() => setIsPlaygroundOpen(true)} className="transition-all px-4 py-2 rounded-2xl text-[11px] font-bold uppercase tracking-wider text-emerald-500 hover:bg-emerald-50 flex items-center gap-2">
               <FlaskConical className="w-4 h-4" /> Playground
            </button>
            <div className="w-px h-6 bg-stone-200 mx-2 hidden md:block"></div>
            
            {/* Audio Environment Toggle */}
            <div className="relative group">
              <button 
                onClick={() => setIsAudioOn(!isAudioOn)} 
                className={`p-2.5 rounded-2xl transition-all border border-white ${isAudioOn ? 'bg-indigo-50 text-indigo-500' : 'text-stone-400 hover:bg-stone-50'}`}
              >
                 <Headphones className="w-4 h-4" />
              </button>
              {isAudioOn && (
                <div className="absolute top-14 right-0 aura-glass p-2 rounded-2xl border-white opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all translate-y-2 group-hover:translate-y-0 w-40">
                  <div className="space-y-1">
                    {[
                      { id: 'rain', icon: <CloudRain className="w-3 h-3" />, label: 'Soft Rain' },
                      { id: 'keyboard', icon: <Volume2 className="w-3 h-3" />, label: 'Keyboard' },
                      { id: 'chimes', icon: <Music className="w-3 h-3" />, label: 'Chimes' }
                    ].map(scene => (
                      <button 
                        key={scene.id}
                        onClick={() => setAudioScene(scene.id as any)}
                        className={`w-full flex items-center gap-3 p-2 rounded-xl text-[10px] font-bold uppercase transition-all ${audioScene === scene.id ? 'bg-indigo-50 text-indigo-600' : 'text-stone-400 hover:bg-stone-50'}`}
                      >
                        {scene.icon} {scene.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div onClick={() => setIsProfileOpen(true)} className="w-10 h-10 rounded-[1.2rem] bg-stone-100 border border-white flex items-center justify-center cursor-pointer hover:bg-stone-200 transition-all shadow-sm">
              <UserCircle2 className="w-5 h-5 text-stone-500" />
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-48 pb-10 px-6 relative text-center">
        <div className="max-w-4xl mx-auto space-y-12">
          
          {/* Seasonal & Mood Switches */}
          <div className="flex flex-col items-center gap-8">
            <div className="flex items-center gap-4">
               <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/60 border border-white text-indigo-500 text-[10px] font-bold uppercase tracking-[0.2em] shadow-sm animate-pulse">
                {seasonalIcon}
                <span>{manualSeason ? `Atmosphere: ${manualSeason}` : `Natural Cycle: ${currentSeason}`}</span>
              </div>
              <div className="flex items-center gap-2 p-1 aura-glass rounded-full border-white/40">
                 {[
                   { id: 'spring', icon: '🌸' },
                   { id: 'summer', icon: '☀️' },
                   { id: 'autumn', icon: '🍂' },
                   { id: 'winter', icon: '❄️' }
                 ].map(s => (
                   <button 
                     key={s.id}
                     onClick={() => setManualSeason(s.id as Season)}
                     className={`w-8 h-8 flex items-center justify-center rounded-full text-sm transition-all ${currentSeason === s.id ? 'bg-white shadow-sm' : 'opacity-40 hover:opacity-80'}`}
                   >
                     {s.icon}
                   </button>
                 ))}
                 <button onClick={() => setManualSeason(null)} className="w-8 h-8 flex items-center justify-center"><RefreshCcw className="w-3 h-3 text-stone-300" /></button>
              </div>
            </div>

            {/* MOOD BROWSER */}
            <div className="flex items-center justify-center gap-2 bg-white/40 aura-glass p-2 rounded-[2.5rem] border-white w-fit mx-auto shadow-sm">
               {[
                  { label: 'Calm', icon: <Wind className="w-4 h-4" /> },
                  { label: 'Curious', icon: <Compass className="w-4 h-4" /> },
                  { label: 'Bold', icon: <Zap className="w-4 h-4" /> },
                  { label: 'Poetic', icon: <Moon className="w-4 h-4" /> },
                  { label: 'Playful', icon: <Smile className="w-4 h-4" /> },
                  { label: 'Deep', icon: <BrainCircuit className="w-4 h-4" /> },
               ].map(mood => (
                 <button 
                  key={mood.label}
                  onClick={() => { setCurrentMood(mood.label as any); showAchievement(`Mood shifted to ${mood.label} 🫧`); }}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full transition-all duration-500 ${currentMood === mood.label ? 'bg-white shadow-md text-indigo-600 scale-105' : 'text-stone-400 hover:text-stone-600'}`}
                 >
                   {mood.icon}
                   <span className="text-[10px] font-bold uppercase tracking-widest hidden sm:inline">{mood.label}</span>
                 </button>
               ))}
            </div>
          </div>

          <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tight text-slate-800 leading-[0.9] transition-all duration-1000">
            {activeView === 'Home' ? 'Gather Your' : activeView === 'Board' ? 'The Thinking' : 'The Sacred'} <br />
            <span className="aura-gradient-text italic">{activeView === 'Home' ? 'Mindful Ideas.' : activeView === 'Board' ? 'Tableau.' : 'Prompt Seeds.'}</span>
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-5 pt-4">
            <button onClick={() => setIsModalOpen(true)} className="px-12 py-5 rounded-[2.5rem] bg-stone-800 text-white font-bold hover:bg-stone-900 transition-all flex items-center gap-3 shadow-2xl shadow-stone-800/20 active:scale-95 group">
              Plant a Prompt <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </header>

      {activeView !== 'Board' && (
        <div className="max-w-7xl mx-auto px-6">
          <Stories />
        </div>
      )}

      <main className="max-w-7xl mx-auto px-6 space-y-12">
        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-6 pb-4 border-b border-stone-200/50">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 p-1 bg-stone-100/50 aura-glass rounded-2xl border-white/60">
              <button 
                onClick={() => setSelectedCategory('All')}
                className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${selectedCategory === 'All' ? 'bg-white shadow-sm text-indigo-600' : 'text-stone-400 hover:text-stone-600'}`}
              >
                All Regions
              </button>
              {Object.values(Category).map(cat => (
                <button 
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${selectedCategory === cat ? 'bg-white shadow-sm text-indigo-600' : 'text-stone-400 hover:text-stone-600'}`}
                >
                  {cat.split(' ')[0]}
                </button>
              ))}
            </div>

            <div className="relative">
              <button 
                onClick={() => setIsTagFilterOpen(!isTagFilterOpen)}
                className={`flex items-center gap-2 px-5 py-3 rounded-2xl border transition-all text-[10px] font-bold uppercase tracking-widest ${selectedTags.length > 0 ? 'bg-indigo-50 border-indigo-100 text-indigo-600' : 'bg-white border-stone-100 text-stone-500 hover:bg-stone-50'}`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Tags {selectedTags.length > 0 && `(${selectedTags.length})`}
              </button>

              {isTagFilterOpen && (
                <>
                  <div className="fixed inset-0 z-[100]" onClick={() => setIsTagFilterOpen(false)} />
                  <div className="absolute top-14 left-0 w-64 p-5 aura-glass rounded-[2rem] border-white shadow-2xl z-[101] animate-in fade-in zoom-in-95 duration-200">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Select Tags</span>
                      {selectedTags.length > 0 && (
                        <button onClick={() => setSelectedTags([])} className="text-[10px] font-bold text-indigo-500 hover:text-indigo-600 uppercase">Clear</button>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto no-scrollbar">
                      {allTags.map(tag => {
                        const isSelected = selectedTags.includes(tag);
                        return (
                          <button
                            key={tag}
                            onClick={() => {
                              setSelectedTags(prev => 
                                isSelected ? prev.filter(t => t !== tag) : [...prev, tag]
                              );
                            }}
                            className={`px-3 py-1.5 rounded-xl text-[10px] font-medium transition-all border ${isSelected ? 'bg-indigo-500 border-indigo-400 text-white shadow-md shadow-indigo-200' : 'bg-white border-stone-100 text-stone-500 hover:border-indigo-200'}`}
                          >
                            #{tag}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4">
             <span className="text-[10px] font-bold text-stone-300 uppercase tracking-widest">{filteredPrompts.length} Seeds Found</span>
          </div>
        </div>

        {activeView === 'Board' ? (
          <BoardView prompts={filteredPrompts} onMovePrompt={handleMovePrompt} onOpenPrompt={setSelectedPrompt} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredPrompts.map((p, idx) => (
              <PromptCard 
                key={p.id} 
                prompt={p} 
                isTop={activeView === 'Popular' && idx < 3} 
                onOpen={setSelectedPrompt} 
              />
            ))}
          </div>
        )}
      </main>

      {/* Achievement Notification */}
      {achievement && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[150] px-6 py-3 aura-glass rounded-[1.5rem] border-white text-stone-600 text-[10px] font-bold uppercase tracking-widest shadow-xl animate-in slide-in-from-top-4 fade-in duration-500 flex items-center gap-3">
          <Sparkles className="w-4 h-4 text-amber-400" /> {achievement}
        </div>
      )}

      {/* Expanded Prompt Reveal View */}
      {selectedPrompt && (
        <div className="fixed inset-0 z-[140] flex items-center justify-center p-4 sm:p-10 bg-stone-900/40 backdrop-blur-md overflow-y-auto">
           <div className="w-full max-w-4xl aura-glass rounded-[3.5rem] bg-white paper-reveal border-white shadow-2xl overflow-hidden relative">
              <button 
                onClick={() => setSelectedPrompt(null)} 
                className="absolute top-8 right-8 p-3 hover:bg-stone-100 rounded-full transition-colors text-stone-400 z-10"
              >
                <X className="w-6 h-6" />
              </button>
              
              <div className="flex flex-col md:flex-row h-full min-h-[500px]">
                <div className="md:w-1/2 p-12 bg-stone-50/50 border-r border-stone-100 flex flex-col justify-between">
                  <div>
                    <div className="flex gap-2 mb-6">
                      <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-500 text-[10px] font-bold uppercase tracking-widest">{selectedPrompt.category}</span>
                    </div>
                    <h2 className="text-4xl font-display font-bold text-stone-800 leading-tight mb-4">{selectedPrompt.title}</h2>
                    <div className="flex items-center gap-3 mb-10">
                      <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center border border-stone-100 text-stone-400 font-bold">{selectedPrompt.author.charAt(0)}</div>
                      <div>
                        <p className="text-sm font-bold text-stone-700">{selectedPrompt.author}</p>
                        <p className="text-[10px] text-stone-400 uppercase tracking-widest font-bold">{selectedPrompt.location}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <h4 className="text-[10px] font-bold text-stone-400 uppercase tracking-widest flex items-center gap-2">
                       <Fingerprint className="w-3 h-3" /> Core Identity
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                       <div className="p-4 rounded-2xl bg-white border border-stone-100">
                          <p className="text-[9px] font-bold text-stone-400 uppercase mb-1">Creativity</p>
                          <p className="text-lg font-display font-bold text-indigo-500">{selectedPrompt.creativityLevel}%</p>
                       </div>
                       <div className="p-4 rounded-2xl bg-white border border-stone-100">
                          <p className="text-[9px] font-bold text-stone-400 uppercase mb-1">Logic</p>
                          <p className="text-lg font-display font-bold text-purple-500">{selectedPrompt.structureLevel}%</p>
                       </div>
                    </div>
                  </div>
                </div>

                <div className="flex-1 p-12 flex flex-col justify-between">
                   <div className="space-y-8">
                     <h4 className="text-[10px] font-bold text-stone-400 uppercase tracking-[0.2em]">Refined Content</h4>
                     <p className="text-xl text-stone-700 font-light leading-relaxed italic border-l-8 border-indigo-100/50 pl-10 mb-10">
                       "{selectedPrompt.content}"
                     </p>
                   </div>
                   
                   <div className="flex gap-4">
                      <button 
                        onClick={() => {
                          navigator.clipboard.writeText(selectedPrompt.content);
                          showAchievement("Copied to clipboard ✨");
                        }}
                        className="flex-1 h-16 bg-stone-800 text-white rounded-[1.8rem] font-bold flex items-center justify-center gap-3 hover:bg-stone-900 transition-all shadow-xl shadow-stone-800/10"
                      >
                         Copy to Clipboard
                      </button>
                      <button className="px-8 h-16 bg-white border border-stone-100 text-stone-500 rounded-[1.8rem] font-bold flex items-center justify-center transition-all hover:bg-stone-50">
                        <Share2 className="w-5 h-5" />
                      </button>
                   </div>
                </div>
              </div>
           </div>
        </div>
      )}

      {/* Modal / Panel Integrations */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-stone-900/30 backdrop-blur-sm">
          <div className="w-full max-w-2xl aura-glass rounded-[3.5rem] overflow-hidden animate-in slide-in-from-bottom-10 duration-700 border-white shadow-2xl">
            <div className="p-10 border-b border-stone-100 flex items-center justify-between bg-white/50">
              <h2 className="text-2xl font-display font-bold text-stone-800">Seed a New Thought</h2>
              <button onClick={() => setIsModalOpen(false)} className="w-10 h-10 flex items-center justify-center rounded-full text-stone-400 hover:bg-stone-100 transition-colors"><Plus className="w-6 h-6 rotate-45" /></button>
            </div>
            <div className="p-12 space-y-8">
              <input type="text" value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder="Title your idea..." className="w-full bg-white/50 border border-stone-100 rounded-[1.8rem] px-6 py-5 outline-none focus:border-indigo-100 transition-all text-stone-800 shadow-inner" />
              <textarea rows={6} value={newContent} onChange={e => setNewContent(e.target.value)} placeholder="What's within the seed?..." className="w-full bg-white/50 border border-stone-100 rounded-[2.5rem] px-8 py-8 outline-none focus:border-indigo-100 transition-all text-stone-800 resize-none text-sm leading-relaxed shadow-inner" />
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Tone</label>
                  <select value={newTone} onChange={e => setNewTone(e.target.value as EmotionalTone)} className="w-full h-14 bg-white/50 border border-stone-100 rounded-2xl px-4 text-sm outline-none">{['Calm', 'Creative', 'Assertive', 'Poetic', 'Technical'].map(t => <option key={t}>{t}</option>)}</select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Category</label>
                  <select value={newCategory} onChange={e => setNewCategory(e.target.value as Category)} className="w-full h-14 bg-white/50 border border-stone-100 rounded-2xl px-4 text-sm outline-none">{Object.values(Category).map(c => <option key={c}>{c}</option>)}</select>
                </div>
              </div>
              <button onClick={handlePost} disabled={analyzing} className="w-full h-16 bg-stone-800 text-white font-bold rounded-[2.2rem] shadow-xl flex items-center justify-center gap-3 hover:bg-stone-900 transition-all disabled:opacity-50">
                {analyzing ? <Loader2 className="w-6 h-6 animate-spin" /> : "Plant Seed"}
              </button>
            </div>
          </div>
        </div>
      )}

      {mentorResult && <MentorOverlay analysis={mentorResult} onClose={() => setMentorResult(null)} onApply={finalizePost} />}
      {isProfileOpen && <ProfilePanel user={MOCK_USER} prompts={prompts} onClose={() => setIsProfileOpen(false)} />}
      {isPlaygroundOpen && <Playground onClose={() => setIsPlaygroundOpen(false)} />}
      <ChatBot />

      <footer className="max-w-4xl mx-auto mt-40 text-center space-y-6 pb-20">
        <div className="w-16 h-1 bg-stone-200 mx-auto rounded-full"></div>
        <p className="text-stone-400 text-[10px] font-bold uppercase tracking-[0.4em]">AuraPrompt • {currentSeason.charAt(0).toUpperCase() + currentSeason.slice(1)} Sanctuary</p>
        <div className="flex items-center justify-center gap-8 text-[10px] font-bold text-stone-300 uppercase tracking-widest">
           <span>Privacy Shield</span>
           <span>Global Node</span>
           <span>Human First</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
