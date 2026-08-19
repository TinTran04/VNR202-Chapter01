import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, X } from 'lucide-react';
import { fetchLeaderboard } from '../services/leaderboard';
import type { LeaderboardEntry } from '../services/leaderboard';
import { loadLocalPlayer, useGameStore } from '../stores/useGameStore';

export function MainMenu() {
  const startGame = useGameStore((state) => state.startGame);
  const localPlayer = useMemo(() => loadLocalPlayer(), []);
  const [name, setName] = useState(localPlayer?.name || '');
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [isLoadingLeaderboard, setIsLoadingLeaderboard] = useState(false);

  useEffect(() => {
    if (!showLeaderboard) return;

    let isMounted = true;

    fetchLeaderboard().then((entries) => {
      if (!isMounted) return;
      setLeaderboard(entries);
      setIsLoadingLeaderboard(false);
    });

    return () => {
      isMounted = false;
    };
  }, [showLeaderboard]);

  const handleStart = () => {
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      alert('Nhập tên đội điều tra ít nhất 2 ký tự.');
      return;
    }

    startGame(trimmed);
  };

  const handleOpenLeaderboard = () => {
    setIsLoadingLeaderboard(true);
    setShowLeaderboard(true);
  };

  return (
    <motion.div
      className="absolute inset-0 z-20 flex items-center justify-center px-5 pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
    >
      <div className="holo-panel pointer-events-auto w-full max-w-2xl rounded-lg p-6 text-center sm:p-10">
        <p className="gold-text mb-3 text-xs font-black uppercase tracking-[0.32em]">
          Trạm Điều Tra Dòng Thời Gian
        </p>
        <h1 className="font-serif text-4xl font-black uppercase leading-tight tracking-wide text-white sm:text-6xl">
          Dòng Thời Gian Thức Tỉnh
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
          Mở 5 cổng thời gian, xác thực 15 mốc dữ kiện và ngăn nhiễu lịch sử vượt ngưỡng.
        </p>

        {localPlayer && localPlayer.name === name.trim() && (
          <div className="mt-6 rounded-lg border border-gold/30 bg-gold/10 p-4 text-left">
            <p className="gold-text text-xs font-black uppercase tracking-[0.22em]">
              Tín hiệu trở lại
            </p>
            <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <span className="text-slate-300">Điều tra viên</span>
              <span className="text-right font-bold text-white">{localPlayer.name}</span>
              <span className="text-slate-300">Điểm cao nhất</span>
              <span className="text-right font-bold text-gold">{localPlayer.bestScore.toLocaleString()}</span>
              <span className="text-slate-300">Số lần mở cổng</span>
              <span className="text-right font-bold text-white">{localPlayer.totalPlays}</span>
            </div>
          </div>
        )}

        <div className="mt-7 flex flex-col gap-3">
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={24}
            placeholder="Nhập tên đội điều tra"
            className="w-full rounded-lg border border-gold/35 bg-black/45 px-4 py-3 text-center text-base font-bold uppercase tracking-wider text-white outline-none transition focus:border-gold focus:shadow-[0_0_24px_rgba(246,196,83,0.24)]"
          />
          <button
            type="button"
            onClick={handleStart}
            className="rounded-lg bg-gold px-5 py-4 text-sm font-black uppercase tracking-[0.22em] text-black shadow-[0_0_30px_rgba(246,196,83,0.35)] transition hover:scale-[1.02] hover:bg-[#ffe08a]"
          >
            Mở cổng thời gian
          </button>
          <button
            type="button"
            onClick={handleOpenLeaderboard}
            className="flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-3 text-sm font-bold uppercase tracking-[0.18em] text-gold transition hover:border-gold/60 hover:bg-gold/10"
          >
            <Trophy size={17} />
            Bảng ghi điểm
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showLeaderboard && (
          <motion.div
            className="absolute inset-0 z-40 flex items-center justify-center bg-black/75 px-4 backdrop-blur-md pointer-events-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="holo-panel max-h-[82vh] w-full max-w-2xl overflow-hidden rounded-lg">
              <div className="flex items-center justify-between border-b border-gold/25 px-5 py-4">
                <h2 className="gold-text text-lg font-black uppercase tracking-[0.2em]">Bảng ghi điểm</h2>
                <button
                  type="button"
                  onClick={() => setShowLeaderboard(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-slate-200 transition hover:border-gold hover:text-gold"
                  aria-label="Đóng bảng điểm"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="max-h-[62vh] overflow-y-auto p-5">
                {isLoadingLeaderboard ? (
                  <p className="py-10 text-center text-sm italic text-slate-400">
                    Đang tải bảng điểm từ Google Sheets...
                  </p>
                ) : leaderboard.length === 0 ? (
                  <p className="py-10 text-center text-sm italic text-slate-400">
                    Chưa có đội điều tra nào xác thực dòng thời gian.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {leaderboard.map((entry, index) => (
                      <div
                        key={`${entry.name}-${entry.date}-${index}`}
                        className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-4 py-3"
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-8 text-center text-lg font-black text-gold">#{index + 1}</span>
                          <span className="font-bold text-white">{entry.name}</span>
                        </div>
                        <span className="font-black text-gold">{entry.score.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
