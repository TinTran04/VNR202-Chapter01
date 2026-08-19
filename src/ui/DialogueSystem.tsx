import { useEffect, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useDialogueStore } from '../stores/useDialogueStore';
import { useGameStore } from '../stores/useGameStore';
import { getShuffledOptions } from '../utils/dialogueOptions';

export function DialogueSystem() {
  const currentNode = useDialogueStore((state) => state.currentNode);
  const advance = useDialogueStore((state) => state.advance);
  const makeChoice = useDialogueStore((state) => state.makeChoice);
  const loadChapter = useDialogueStore((state) => state.loadChapter);
  const choiceSeed = useGameStore((state) => state.choiceSeed);

  const shuffledOptions = useMemo(() => {
    if (currentNode?.type !== 'choice' || !currentNode.options) return [];
    return getShuffledOptions(currentNode.options, `${choiceSeed}:${currentNode.id}`);
  }, [choiceSeed, currentNode]);

  useEffect(() => {
    loadChapter(1);
  }, [loadChapter]);

  if (!currentNode) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-end px-4 pb-5 sm:pb-7">
      <AnimatePresence mode="wait">
        {currentNode.type === 'line' && (
          <motion.button
            type="button"
            key={currentNode.id}
            onClick={() => advance()}
            className="holo-panel pointer-events-auto relative w-full max-w-4xl cursor-pointer rounded-lg p-5 text-left sm:p-6"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
          >
            {currentNode.speaker && (
              <span className="absolute -top-4 left-5 rounded-md border border-gold/35 bg-[#120f07] px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-gold">
                {currentNode.speaker}
              </span>
            )}
            <p className="mt-2 text-base font-semibold leading-relaxed text-slate-100 sm:text-lg">
              {currentNode.text}
            </p>
            <p className="mt-4 text-right text-[11px] font-black uppercase tracking-[0.18em] text-gold">
              Click để tiếp tục
            </p>
          </motion.button>
        )}

        {currentNode.type === 'choice' && (
          <motion.div
            key={currentNode.id}
            className="pointer-events-auto flex w-full max-w-4xl flex-col gap-3"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
          >
            <div className="holo-panel rounded-lg p-4 text-center sm:p-5">
              {currentNode.narration && (
                <p className="mb-3 border-b border-gold/20 pb-3 text-left text-sm font-semibold leading-relaxed text-cyan sm:text-base">
                  {currentNode.narration}
                </p>
              )}
              <p className="text-base font-black leading-relaxed text-white sm:text-lg">{currentNode.prompt}</p>
              <p className="mt-2 text-[11px] font-black uppercase tracking-[0.22em] text-gold">
                Nhiệm vụ xác thực dòng thời gian
              </p>
            </div>

            <div className="grid gap-2 sm:gap-3">
              {shuffledOptions.map((option) => (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => makeChoice(option)}
                  className="group flex min-h-[64px] w-full items-start gap-3 rounded-lg border border-white/15 bg-black/55 p-3 text-left text-slate-100 shadow-[0_12px_28px_rgba(0,0,0,0.25)] transition hover:border-gold/80 hover:bg-gold/12 hover:shadow-[0_0_24px_rgba(246,196,83,0.16)] sm:p-4"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-gold/10 text-sm font-black text-gold transition group-hover:bg-gold group-hover:text-black">
                    {option.key}
                  </span>
                  <span className="min-w-0 pt-1 text-sm font-bold leading-relaxed sm:text-base">
                    {option.label}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
