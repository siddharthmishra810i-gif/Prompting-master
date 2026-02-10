
export enum Category {
  CREATIVE = 'Creative Expression',
  TECHNICAL = 'Technical Logic',
  STRATEGY = 'Strategic Mindset',
  ENLIGHTENMENT = 'Learning & Growth',
  VISUALS = 'Visual Imagination',
  SHELTER = 'Utility & Tools'
}

export type EmotionalTone = 'Calm' | 'Creative' | 'Assertive' | 'Poetic' | 'Technical';
export type Mood = 'Calm' | 'Curious' | 'Bold' | 'Poetic' | 'Playful' | 'Deep';
export type Season = 'spring' | 'summer' | 'autumn' | 'winter';

export interface PromptAnalysis {
  isValid: boolean;
  score: number; // 0 to 100
  mentorFeedback: string;
  suggestions: string[];
  refinedPrompt: string;
  compatibility: string[];
  suggestedTone: EmotionalTone;
}

export interface PromptEntry {
  id: string;
  title: string;
  content: string;
  category: Category;
  author: string;
  authorId: string;
  location: string;
  createdAt: number;
  hearts: number;
  tags: string[];
  tone: EmotionalTone;
  mood?: Mood;
  remixedFrom?: string;
  creativityLevel: number; // 0-100
  structureLevel: number; // 0-100
  isLiveEditing?: boolean; // New real-time indicator
}

export interface UserProfile {
  id: string;
  name: string;
  bio: string;
  location: string;
  joinedDate: number;
  plantedCount: number;
  heartsReceived: number;
  avatarSeed: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface GroundingSource {
  title: string;
  uri: string;
}
