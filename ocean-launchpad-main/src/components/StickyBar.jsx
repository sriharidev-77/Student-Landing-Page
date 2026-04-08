import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ArrowRight, Clock, Flame, Users } from "lucide-react";

const StickyBar = () => {
  const [visible, setVisible] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => {
    setVisible(v > 500);
  });

  const scrollToRegister = () => {
    document.getElementById("register")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="sticky-bar"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 28 }}
          className="fixed bottom-0 left-0 right-0 z-50"
        >
          {/* Glow line at top */}
          <div className="h-px w-full bg-gradient-to-r from-transparent via-primary to-transparent opacity-60" />

          <div
            className="relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, hsl(220,50%,12%) 0%, hsl(235,55%,10%) 50%, hsl(245,60%,10%) 100%)",
              backdropFilter: "blur(20px)",
            }}
          >
            {/* Animated shimmer sweep */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <motion.div
                className="absolute inset-y-0 w-[200px] opacity-10"
                style={{
                  background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.8), transparent)",
                  filter: "blur(12px)",
                }}
                animate={{ x: ["-200px", "calc(100vw + 200px)"] }}
                transition={{ duration: 4, repeat: Infinity, repeatDelay: 6, ease: "easeInOut" }}
              />
            </div>

            <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-4 relative z-10">

              {/* Left — course info (desktop only) */}
              <div className="hidden md:flex items-center gap-5 min-w-0">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="h-8 w-8 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center flex-shrink-0">
                    <Flame className="h-4 w-4 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-black text-white text-sm leading-tight">Plus Two Bridge Course</p>
                    <p className="text-white/50 text-[11px]">Ocean Academy Puducherry</p>
                  </div>
                </div>

              </div>

              {/* Right — badges + CTA */}
              <div className="flex items-center justify-between w-full md:w-auto md:justify-end gap-3 flex-shrink-0">
                {/* Trust badges (desktop) */}
                <div className="hidden lg:flex items-center gap-3">
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10">
                    <Clock className="h-3.5 w-3.5 text-white/50" />
                    <span className="text-white/60 text-[11px] font-medium whitespace-nowrap">3 Months</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10">
                    <Users className="h-3.5 w-3.5 text-white/50" />
                    <span className="text-white/60 text-[11px] font-medium whitespace-nowrap">2,400+ Alumni</span>
                  </div>
                </div>

                {/* Mobile Urgency Text (hidden on desktop) */}
                <div className="flex md:hidden flex-col items-start text-left order-1">
                  <span className="flex items-center gap-1 font-bold text-xs text-rose-400 animate-pulse">
                    <Flame className="w-3 h-3 fill-rose-500" /> Limited Spots
                  </span>
                  <span className="text-white/50 text-[10px] uppercase font-semibold">Ends Soon</span>
                </div>

                {/* CTA Button */}
                <motion.button
                  onClick={scrollToRegister}
                  whileTap={{ scale: 0.96 }}
                  whileHover={{ scale: 1.04 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  className="relative group overflow-hidden flex items-center gap-2 px-4 py-2.5 md:px-5 rounded-xl font-black text-xs sm:text-sm text-white transition-all duration-200 order-2 md:order-last"
                  style={{
                    background: "linear-gradient(135deg, hsl(200,100%,50%) 0%, hsl(220,95%,60%) 50%, hsl(260,90%,65%) 100%)",
                    boxShadow: "0 0 20px rgba(96,165,250,0.4), 0 4px 12px rgba(0,0,0,0.3)",
                  }}
                >
                  {/* Shimmer on button */}
                  <span
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background: "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.25) 50%, transparent 60%)",
                    }}
                  />
                  <span className="relative z-10 whitespace-nowrap">Join The Full Course</span>
                  <motion.span
                    className="relative z-10"
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <ArrowRight className="h-3.5 w-3.5 md:h-4 md:w-4" />
                  </motion.span>
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default StickyBar;
