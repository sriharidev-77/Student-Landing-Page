import { motion, useAnimationFrame, useMotionValue } from "framer-motion";
import { useRef } from "react";
import { Sparkles } from "lucide-react";

const tools = [
  { name: "Cursor AI",       domain: "cursor.com",         color: "from-blue-500 to-blue-600" },
  { name: "Perplexity",      domain: "perplexity.ai",      color: "from-teal-500 to-cyan-600" },
  { name: "Replit AI",       domain: "replit.com",         color: "from-orange-500 to-amber-600" },
  { name: "Tabnine",         domain: "tabnine.com",        color: "from-purple-500 to-violet-600" },
  { name: "Codeium",         domain: "codeium.com",        color: "from-emerald-500 to-green-600" },
  { name: "Lovable",         domain: "lovable.dev",        color: "from-pink-500 to-rose-600" },
  { name: "ChatGPT",         domain: "openai.com",         color: "from-green-500 to-teal-600" },
  { name: "GitHub Copilot",  domain: "github.com",         color: "from-gray-500 to-slate-600" },
  { name: "Gemini",          domain: "gemini.google.com",  color: "from-blue-400 to-indigo-600" },
  { name: "Claude",          domain: "anthropic.com",      color: "from-amber-500 to-orange-600" },
];

/* ─── Framer-Motion ticker (no CSS animation conflicts) ─── */
const Ticker = ({ speed = 45 }) => {
  const xPos = useMotionValue(0);
  const isPaused = useRef(false);
  const ITEM_W = 200; // approx pill width + gap
  const TOTAL_W = ITEM_W * tools.length;
  const duplicated = [...tools, ...tools];

  useAnimationFrame((_, delta) => {
    if (isPaused.current) return;
    let curr = xPos.get() - (speed * delta) / 1000;
    if (curr <= -TOTAL_W) curr += TOTAL_W;
    xPos.set(curr);
  });

  return (
    <div
      className="overflow-hidden relative"
      onMouseEnter={() => { isPaused.current = true; }}
      onMouseLeave={() => { isPaused.current = false; }}
    >
      {/* Left fade */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10"
        style={{ background: "linear-gradient(to right, hsl(220,70%,12%) 0%, transparent 100%)" }}
      />
      {/* Right fade */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10"
        style={{ background: "linear-gradient(to left, hsl(220,70%,12%) 0%, transparent 100%)" }}
      />

      <motion.div className="flex gap-4 py-2" style={{ x: xPos }}>
        {duplicated.map((t, i) => (
          <div
            key={i}
            className="flex-shrink-0 group flex items-center gap-3 px-5 py-3 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/25 transition-all duration-300 cursor-pointer"
          >
            {/* icon */}
            <div className={`h-8 w-8 rounded-xl bg-gradient-to-br ${t.color} flex items-center justify-center shadow-md flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
              <img
                src={`https://www.google.com/s2/favicons?domain=${t.domain}&sz=64`}
                alt={t.name}
                className="w-5 h-5 object-contain brightness-0 invert"
                onError={(e) => { e.currentTarget.style.display = "none"; }}
              />
            </div>
            <span className="text-white/80 group-hover:text-white font-semibold text-sm whitespace-nowrap transition-colors duration-300">
              {t.name}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

const AIToolsSection = () => (
  <section
    className="py-10 md:py-16 overflow-hidden relative"
    style={{
      background: "linear-gradient(160deg, hsl(220,70%,11%) 0%, hsl(235,60%,16%) 50%, hsl(245,55%,12%) 100%)",
    }}
  >
    {/* Ambient orbs */}
    <div className="pointer-events-none absolute top-0 left-1/4 w-[400px] h-[400px] rounded-full bg-primary/10 blur-[100px]" />
    <div className="pointer-events-none absolute bottom-0 right-1/4 w-[300px] h-[300px] rounded-full bg-accent/8 blur-[80px]" />

    {/* Header */}
    <div className="container mx-auto px-4 md:px-8 text-center mb-14 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-bold uppercase tracking-[0.2em] mb-5">
          <Sparkles className="h-4 w-4" /> AI-Powered Learning
        </span>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
          Supercharge Your Coding with <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-primary to-sky-400">AI</span>
        </h2>
        <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto">
          We train you on <span className="text-white font-semibold">10+ industry-leading AI tools</span> used by top engineers worldwide.
        </p>
      </motion.div>
    </div>

    {/* Ticker — centred at 70% width */}
    <div className="flex justify-center relative z-10">
      <div className="w-full md:w-[70%]">
        <Ticker speed={48} />
      </div>
    </div>
  </section>
);

export default AIToolsSection;
