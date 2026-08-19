import { create } from 'zustand';

export type ChapterNumber = 1 | 2 | 3 | 4 | 5;

export type EndGameStatus = {
  type: 'win' | 'lose';
  title: string;
  message: string;
};

export interface SessionStats {
  totalQuestions: number;
  bestAnswers: number;
  partialAnswers: number;
  wrongAnswers: number;
  chapterReached: number;
}

export interface LocalPlayerData {
  name: string;
  bestScore: number;
  bestEnding: string;
  totalPlays: number;
  lastSession: SessionStats | null;
}

interface GameState {
  isStarted: boolean;
  chapter: ChapterNumber;
  timelineStability: number;
  evidence: number;
  playerName: string;
  choiceSeed: string;
  endGameStatus: EndGameStatus | null;
  sessionStats: SessionStats;

  startGame: (name: string) => void;
  setChapter: (chapter: ChapterNumber) => void;
  setEndGameStatus: (status: EndGameStatus | null) => void;
  updateSessionStat: (updater: (stats: SessionStats) => SessionStats) => void;
  saveProgress: (score: number, endingType: string) => void;
}

const LOCAL_KEY = 'vnr_timeline_player';

const initialSessionStats: SessionStats = {
  totalQuestions: 0,
  bestAnswers: 0,
  partialAnswers: 0,
  wrongAnswers: 0,
  chapterReached: 1,
};

export function loadLocalPlayer(): LocalPlayerData | null {
  const existing = localStorage.getItem(LOCAL_KEY);
  if (!existing) return null;

  try {
    return JSON.parse(existing) as LocalPlayerData;
  } catch (error) {
    console.error('Không đọc được dữ liệu VNR local:', error);
    return null;
  }
}

export const useGameStore = create<GameState>((set, get) => ({
  isStarted: false,
  chapter: 1,
  timelineStability: 50,
  evidence: 1000,
  playerName: '',
  choiceSeed: 'menu',
  endGameStatus: null,
  sessionStats: { ...initialSessionStats },

  startGame: (name) => set({
    isStarted: true,
    chapter: 1,
    timelineStability: 50,
    evidence: 1000,
    playerName: name,
    choiceSeed: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`,
    endGameStatus: null,
    sessionStats: { ...initialSessionStats },
  }),

  setChapter: (chapter) => set((state) => ({
    chapter,
    sessionStats: {
      ...state.sessionStats,
      chapterReached: Math.max(state.sessionStats.chapterReached, chapter),
    },
  })),

  setEndGameStatus: (status) => set({ endGameStatus: status }),

  updateSessionStat: (updater) => set((state) => ({
    sessionStats: updater(state.sessionStats),
  })),

  saveProgress: (score, endingType) => {
    const { playerName, sessionStats } = get();
    if (!playerName) return;

    const existing = loadLocalPlayer();
    let player: LocalPlayerData = {
      name: playerName,
      bestScore: 0,
      bestEnding: '',
      totalPlays: 0,
      lastSession: null,
    };

    if (existing && existing.name === playerName) {
      player = existing;
    }

    player.totalPlays += 1;
    player.lastSession = sessionStats;

    if (score > player.bestScore) {
      player.bestScore = score;
      player.bestEnding = endingType;
    }

    localStorage.setItem(LOCAL_KEY, JSON.stringify(player));
  },
}));
