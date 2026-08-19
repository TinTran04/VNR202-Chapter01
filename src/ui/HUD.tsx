import { motion } from 'framer-motion';
import { useGameStore } from '../stores/useGameStore';

const chapterTitles = {
  1: 'Khe Nứt Thuộc Địa',
  2: 'Hải Trình 1911',
  3: 'Mạng Truyền Bá',
  4: 'Nút Hợp Nhất 1930',
  5: 'Thời Cơ Tháng Tám',
} as const;

export function HUD() {
  const chapter = useGameStore((state) => state.chapter);
  const timelineStability = useGameStore((state) => state.timelineStability);
  const evidence = useGameStore((state) => state.evidence);

  return (
    <motion.div
      className="pointer-events-none absolute inset-0 z-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="absolute left-4 top-4 flex w-[min(360px,calc(100vw-2rem))] flex-col gap-3">
        <div className="holo-panel rounded-lg px-4 py-3">
          <div className="mb-2 flex items-center justify-between gap-4">
            <span className="text-[11px] font-black uppercase tracking-[0.18em] text-gold">
              Độ ổn định dòng thời gian
            </span>
            <span className="text-xs font-black text-white">{timelineStability}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full bg-gradient-to-r from-danger via-gold to-[#fff0ad]"
              animate={{ width: `${timelineStability}%` }}
              transition={{ duration: 0.45 }}
            />
          </div>
        </div>
        <div className="holo-panel flex items-center justify-between rounded-lg px-4 py-3">
          <span className="text-[11px] font-black uppercase tracking-[0.18em] text-cyan">
            Dữ kiện khôi phục
          </span>
          <span className="text-xs font-black text-white">{evidence.toLocaleString()}</span>
        </div>
      </div>

      <div className="absolute right-4 top-4 max-w-[min(340px,calc(100vw-2rem))] text-right">
        <div className="holo-panel rounded-lg px-5 py-3">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-gold">
            Cổng {chapter}/5
          </p>
          <p className="mt-1 text-sm font-bold text-white">{chapterTitles[chapter]}</p>
        </div>
      </div>
    </motion.div>
  );
}
