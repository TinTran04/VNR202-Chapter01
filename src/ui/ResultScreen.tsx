import { useGameStore } from '../stores/useGameStore';

type ResultScreenProps = {
  onRestart: () => void;
};

export function ResultScreen({ onRestart }: ResultScreenProps) {
  const endGameStatus = useGameStore((state) => state.endGameStatus);
  const playerName = useGameStore((state) => state.playerName);
  const timelineStability = useGameStore((state) => state.timelineStability);
  const evidence = useGameStore((state) => state.evidence);
  const sessionStats = useGameStore((state) => state.sessionStats);

  if (!endGameStatus) return null;

  const isWin = endGameStatus.type === 'win';
  const score = Math.max(0, timelineStability * 100) + evidence;

  return (
    <div className={`holo-panel w-full max-w-4xl rounded-lg p-6 text-center ${isWin ? '' : 'danger-glitch'} sm:p-8`}>
      <p className="gold-text mb-3 text-xs font-black uppercase tracking-[0.28em]">
        Báo cáo xác thực
      </p>
      <h2 className={`text-3xl font-black uppercase tracking-wide sm:text-5xl ${isWin ? 'text-gold' : 'text-danger'}`}>
        {endGameStatus.title}
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-sm font-semibold leading-relaxed text-slate-200 sm:text-base">
        {endGameStatus.message}
      </p>

      <div className="mt-6 grid gap-3 rounded-lg border border-white/10 bg-black/35 p-4 text-left sm:grid-cols-2">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-slate-400">Đội điều tra</p>
          <p className="mt-1 text-xl font-black uppercase text-white">{playerName}</p>
        </div>
        <div className="sm:text-right">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-slate-400">Điểm dòng thời gian</p>
          <p className="mt-1 text-3xl font-black text-gold">{score.toLocaleString()}</p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-5">
        {[
          ['Đúng nhất', sessionStats.bestAnswers],
          ['Gần đúng', sessionStats.partialAnswers],
          ['Sai lệch', sessionStats.wrongAnswers],
          ['Dữ kiện', evidence.toLocaleString()],
          ['Cổng đạt', `${sessionStats.chapterReached}/5`],
        ].map(([label, value]) => (
          <div key={label} className="rounded-lg border border-white/10 bg-white/5 p-3">
            <p className="text-[10px] font-black uppercase tracking-[0.14em] text-slate-400">{label}</p>
            <p className="mt-1 text-xl font-black text-white">{value}</p>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={onRestart}
        className="mt-7 rounded-lg bg-gold px-7 py-3 text-sm font-black uppercase tracking-[0.2em] text-black transition hover:scale-[1.03] hover:bg-[#ffe08a]"
      >
        Mở lại cổng thời gian
      </button>
    </div>
  );
}
