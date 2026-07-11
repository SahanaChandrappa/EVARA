import React from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
  const [count, setCount] = React.useState(0);
  const [done, setDone] = React.useState(
    () => sessionStorage.getItem("evara_loaded") === "1"
  );

  React.useEffect(() => {
    if (done) return;
    document.body.style.overflow = "hidden";
    const start = performance.now();
    const dur = 1700;
    let raf;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / dur);
      setCount(Math.round(p * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          sessionStorage.setItem("evara_loaded", "1");
          setDone(true);
          document.body.style.overflow = "";
        }, 350);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = "";
    };
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[200] flex items-center justify-center"
          style={{ background: "#05100B" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          data-testid="preloader"
        >
          <div className="flex flex-col items-center gap-4">
            <div
              className="text-6xl md:text-8xl text-[var(--evara-primary)] select-none"
              style={{
                fontFamily: "'Mona Sans Variable', sans-serif",
                fontVariationSettings: `'wght' ${200 + count * 7}, 'wdth' ${
                  85 + count * 0.4
                }`,
                letterSpacing: "-0.03em",
              }}
            >
              EVARA
            </div>
            <div className="text-[10px] tracking-[0.32em] uppercase font-semibold text-[var(--evara-text-2)]">
              Ever Growing Excellence
            </div>
          </div>
          <div
            className="absolute bottom-8 right-8 md:bottom-12 md:right-14 text-7xl md:text-9xl leading-none select-none text-[var(--evara-text)]"
            style={{
              fontFamily: "'Mona Sans Variable', sans-serif",
              fontVariationSettings: "'wght' 800, 'wdth' 115",
              letterSpacing: "-0.04em",
            }}
            data-testid="preloader-counter"
          >
            {count}
            <span className="text-3xl md:text-5xl text-[var(--evara-primary)]">%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
