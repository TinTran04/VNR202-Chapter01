import { useState } from 'react';
import { HelpCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export function GameGuide() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="pointer-events-auto absolute bottom-4 right-4 z-30 flex items-center gap-2 rounded-lg border border-gold/35 bg-black/55 px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-gold backdrop-blur-md transition hover:border-gold hover:bg-gold hover:text-black"
      >
        <HelpCircle size={17} />
        Hướng dẫn
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="pointer-events-auto absolute inset-0 z-50 flex items-center justify-center bg-black/75 px-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="holo-panel w-full max-w-xl rounded-lg"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.96 }}
            >
              <div className="flex items-center justify-between border-b border-gold/25 px-5 py-4">
                <h2 className="gold-text text-lg font-black uppercase tracking-[0.2em]">Hướng dẫn</h2>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-slate-200 transition hover:border-gold hover:text-gold"
                  aria-label="Đóng hướng dẫn"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="space-y-4 p-5 text-sm font-semibold leading-relaxed text-slate-200">
                <p>
                  Bạn là VNR-09, điều tra viên dòng thời gian. Mỗi cổng có 3 mốc dữ kiện cần xác thực từ tài liệu lịch sử gốc.
                </p>
                <p>
                  Mỗi câu có 4 lựa chọn: 1 đúng nhất, 1 gần đúng và 2 sai lệch. Sau khi chọn, LIA sẽ phản hồi ngay để bạn đối chiếu.
                </p>
                <p>
                  Lựa chọn đúng giúp tăng độ ổn định dòng thời gian và dữ kiện khôi phục. Nếu độ ổn định về 0, nhiễu thời gian sẽ vượt ngưỡng.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
