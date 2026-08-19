import { create } from 'zustand';
import chapter1Data from '../data/chapter1.json';
import chapter2Data from '../data/chapter2.json';
import chapter3Data from '../data/chapter3.json';
import chapter4Data from '../data/chapter4.json';
import chapter5Data from '../data/chapter5.json';
import { submitScore } from '../services/leaderboard';
import { useGameStore } from './useGameStore';
import type { ChapterNumber } from './useGameStore';

export type ChoiceQuality = 'best' | 'partial' | 'wrong';

export type DialogueOption = {
  key: string;
  label: string;
  consequence: string;
  timelineDelta: number;
  evidenceDelta: number;
  quality: ChoiceQuality;
  feedback: string;
};

export type DialogueNode = {
  id: string;
  type: 'line' | 'choice';
  speaker?: string;
  text?: string;
  narration?: string;
  prompt?: string;
  sceneCode?: string;
  options?: DialogueOption[];
  next?: string;
};

interface DialogueState {
  currentNode: DialogueNode | null;
  nodesMap: Record<string, DialogueNode>;

  loadChapter: (chapter: ChapterNumber) => void;
  advance: (nextNodeId?: string) => void;
  makeChoice: (option: DialogueOption) => void;
}

const chapters = {
  1: { data: chapter1Data, startNode: 'ch1_start' },
  2: { data: chapter2Data, startNode: 'ch2_start' },
  3: { data: chapter3Data, startNode: 'ch3_start' },
  4: { data: chapter4Data, startNode: 'ch4_start' },
  5: { data: chapter5Data, startNode: 'ch5_start' },
} as const;

function getFinalScore(timelineStability: number, evidence: number) {
  return Math.max(0, timelineStability * 100) + evidence;
}

function saveScore(endingType: string) {
  const game = useGameStore.getState();
  const score = getFinalScore(game.timelineStability, game.evidence);
  submitScore(game.playerName, score);
  game.saveProgress(score, endingType);
  return score;
}

function getFeedbackSpeaker(quality: ChoiceQuality) {
  if (quality === 'best') return 'LIA - Dữ kiện ổn định';
  if (quality === 'partial') return 'LIA - Cần đối chiếu thêm';
  return 'LIA - Nhiễu dữ kiện';
}

export const useDialogueStore = create<DialogueState>((set, get) => ({
  currentNode: null,
  nodesMap: {},

  loadChapter: (chapter) => {
    const chapterConfig = chapters[chapter];
    const map: Record<string, DialogueNode> = {};

    chapterConfig.data.nodes.forEach((node: DialogueNode) => {
      map[node.id] = node;
    });

    set({ nodesMap: map, currentNode: map[chapterConfig.startNode] });
    useGameStore.getState().setChapter(chapter);
  },

  advance: (nextNodeId) => {
    const { currentNode, nodesMap, loadChapter } = get();
    if (!currentNode) return;

    const nextId = nextNodeId || currentNode.next;
    const game = useGameStore.getState();

    if (nextId === 'ending') {
      const score = saveScore('timeline_failed');
      game.setEndGameStatus({
        type: 'lose',
        title: 'NHIỄU THỜI GIAN VƯỢT NGƯỠNG',
        message: `Dòng thời gian sụp đổ với điểm xác thực ${score.toLocaleString()}. Hãy khởi động lại quá trình đối chiếu.`,
      });
      set({ currentNode: null });
      return;
    }

    if (nextId === 'next_chapter') {
      if (game.chapter < 5) {
        loadChapter((game.chapter + 1) as ChapterNumber);
      }
      return;
    }

    if (nextId === 'true_ending') {
      const score = saveScore('timeline_awakened');
      game.setEndGameStatus({
        type: 'win',
        title: 'DÒNG THỜI GIAN ĐÃ THỨC TỈNH',
        message: `15 mốc dữ kiện đã được xác thực. Tổng điểm dòng thời gian: ${score.toLocaleString()}.`,
      });
      set({ currentNode: null });
      return;
    }

    if (nextId && nodesMap[nextId]) {
      set({ currentNode: nodesMap[nextId] });
    } else {
      set({ currentNode: null });
    }
  },

  makeChoice: (option) => {
    const { currentNode } = get();
    if (!currentNode) return;

    const game = useGameStore.getState();
    const nextStability = Math.max(0, Math.min(100, game.timelineStability + option.timelineDelta));
    const nextEvidence = Math.max(0, game.evidence + option.evidenceDelta);

    game.updateSessionStat((stats) => ({
      ...stats,
      totalQuestions: stats.totalQuestions + 1,
      bestAnswers: stats.bestAnswers + (option.quality === 'best' ? 1 : 0),
      partialAnswers: stats.partialAnswers + (option.quality === 'partial' ? 1 : 0),
      wrongAnswers: stats.wrongAnswers + (option.quality === 'wrong' ? 1 : 0),
    }));

    useGameStore.setState({
      timelineStability: nextStability,
      evidence: nextEvidence,
    });

    if (nextStability <= 0) {
      game.setEndGameStatus({
        type: 'lose',
        title: 'NHIỄU THỜI GIAN VƯỢT NGƯỠNG',
        message: 'Độ ổn định dòng thời gian đã về 0. Cần khởi động lại nhiệm vụ xác thực.',
      });
      set({ currentNode: null });
      return;
    }

    set({
      currentNode: {
        id: `${currentNode.id}_${option.quality}_feedback`,
        type: 'line',
        speaker: getFeedbackSpeaker(option.quality),
        text: option.feedback,
        next: option.consequence,
        sceneCode: currentNode.sceneCode,
      },
    });
  },
}));
