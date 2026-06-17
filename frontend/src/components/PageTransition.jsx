import React from "react";
import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Premium page-transition curtain.
 * On every route change, a sage gradient panel sweeps up from the bottom,
 * briefly shows the EVARA mark, then sweeps out to the top — revealing
 * the next page underneath.
 */
export default function PageTransition() {
  const location = useLocation();
  const [phase, setPhase] = React.useState("idle"); // idle | covering | uncovering
  const prevPath = React.useRef(location.pathname);

  React.useEffect(() => {
    if (prevPath.current === location.pathname) return;
    prevPath.current = location.pathname;
    setPhase("covering");
    const t1 = setTimeout(() => setPhase("uncovering"), 520);
    const t2 = setTimeout(() => setPhase("idle"), 1080);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [location.pathname]);

  const variants = {
    idle: { y: "100%" },
    covering: { y: "0%" },
    uncovering: { y: "-100%" },
  };

  const transition = {
    duration: 0.55,
    ease: [0.76, 0, 0.24, 1],
  };

  return (
    <AnimatePresence>
      {phase !== "idle" && (
        <motion.div
          key="curtain"
          className="fixed inset-0 z-[100] pointer-events-none flex items-center justify-center"
          style={{
            background:
              "linear-gradient(180deg, #1F5C4A 0%, #2A6E5B 55%, #1F5C4A 100%)",
          }}
          initial={{ y: "100%" }}
          animate={phase === "covering" ? "covering" : "uncovering"}
          variants={variants}
          transition={transition}
          exit={{ y: "-100%" }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: phase === "covering" ? 1 : 0, scale: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex flex-col items-center gap-3"
          >
            <div className="font-serif text-6xl md:text-7xl text-white tracking-[0.12em]">
              EVARA
            </div>
            <div className="h-px w-24 bg-white/30" />
            <div className="text-white/70 text-[10px] tracking-[0.32em] uppercase font-semibold">
              Ever Growing Excellence
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
