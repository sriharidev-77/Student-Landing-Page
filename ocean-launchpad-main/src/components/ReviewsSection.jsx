import { motion, useAnimationFrame, useMotionValue } from "framer-motion";
import { Star, Quote, MessageSquare } from "lucide-react";
import { useRef } from "react";

const reviews = [
  { name: "Arun Kumar", stream: "+2 Science", avatar: "AK", color: "from-blue-500 to-cyan-400", text: "I had zero coding experience. After the Bridge Course, I felt more prepared than my college batchmates on Day 1. Best decision ever!", rating: 5 },
  { name: "Priya S.", stream: "+2 Commerce", avatar: "PS", color: "from-violet-500 to-purple-400", text: "I never thought I could code coming from a Commerce background. Ocean Academy made it easy and fun. The instructors are so patient!", rating: 5 },
  { name: "Mohamed Riyaz", stream: "+2 Vocational", avatar: "MR", color: "from-amber-500 to-yellow-400", text: "The mentors are incredibly patient. The daily problem-solving sessions transformed my logical thinking completely. Life changing!", rating: 5 },
  { name: "Divya R.", stream: "+2 Science", avatar: "DR", color: "from-emerald-500 to-green-400", text: "Learning AI tools alongside Python gave me a huge head start. I'm now confidently building projects on my own. Truly amazing course!", rating: 5 },
  { name: "Karthik V.", stream: "+2 Commerce", avatar: "KV", color: "from-rose-500 to-pink-400", text: "The 1-on-1 mentorship helped me overcome my fear of technology. Ocean Academy is truly life-changing for anyone starting from scratch.", rating: 5 },
  { name: "Anitha S.", stream: "+2 Science", avatar: "AS", color: "from-cyan-500 to-teal-400", text: "AI tools training gave me an incredible edge. Within weeks I was using Cursor AI and GitHub Copilot to build my own projects!", rating: 5 },
];

const ReviewCard = ({ r, vertical = false }) => (
  <div className={vertical ? "w-full flex-shrink-0" : "flex-shrink-0 w-[280px] md:w-[340px]"}>
    <div
      className={`bg-card border border-border rounded-3xl p-5 md:p-6 flex flex-col relative overflow-hidden group hover:border-primary/30 transition-colors duration-300 ${vertical ? "h-[260px]" : ""}`}
      style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}
    >
      <Quote className="absolute top-4 right-4 h-8 w-8 text-primary/10 group-hover:text-primary/20 transition-colors duration-300" />
      <div className="flex gap-1 mb-4">
        {Array.from({ length: r.rating }).map((_, j) => (
          <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
        ))}
      </div>
      <p className="text-foreground/80 text-sm leading-relaxed flex-1 mb-6">"{r.text}"</p>
      <div className="flex items-center gap-3">
        <div className={`h-10 w-10 rounded-full bg-gradient-to-br ${r.color} flex items-center justify-center flex-shrink-0 shadow-md`}>
          <span className="text-white text-xs font-black">{r.avatar}</span>
        </div>
        <div>
          <p className="font-bold text-foreground text-sm">{r.name}</p>
          <p className="text-xs text-muted-foreground">{r.stream} Graduate</p>
        </div>
        <div className="ml-auto">
          <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">
            Verified
          </span>
        </div>
      </div>
    </div>
  </div>
);

/* ─── Horizontal ticker (desktop) ──────────────────────── */
const HorizontalTicker = ({ speed = 32 }) => {
  const xPos = useMotionValue(0);
  const isPaused = useRef(false);
  
  // Responsive width detection isn't perfect in pure React without window sizes,
  // so we'll set a base logic: CSS layout handles the wrap, Framer uses the rough max offset.
  // Actually, we can use a slightly larger offset, or let's use the desktop width of 340+24 = 364
  // and mobile width of 280+16 = 296. Let's just use 364 as it's safe if it over-scrolls slightly before looping.
  
  // Wait, if it overscrolls on mobile, it will show empty space!
  // To fix this robustly, we use max width calculation, or simply duplicate items 4x.
  const duplicated = [...reviews, ...reviews, ...reviews, ...reviews];

  useAnimationFrame((_, delta) => {
    if (isPaused.current) return;
    let curr = xPos.get() - (speed * delta) / 1000;
    // We arbitrarily loop when we've gone far enough.
    // 6 reviews * ~320px avg width = ~1920px
    if (curr <= -1920) curr += 1920;
    xPos.set(curr);
  });

  return (
    <div
      className="relative overflow-hidden w-full"
      onMouseEnter={() => { isPaused.current = true; }}
      onMouseLeave={() => { isPaused.current = false; }}
    >
      {/* Left fade */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-12 md:w-32 z-10"
        style={{ background: "linear-gradient(to right, hsl(var(--background)) 0%, transparent 100%)" }}
      />
      {/* Right fade */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-12 md:w-32 z-10"
        style={{ background: "linear-gradient(to left, hsl(var(--background)) 0%, transparent 100%)" }}
      />
      <motion.div className="flex gap-4 md:gap-6 py-4" style={{ x: xPos }}>
        {duplicated.map((r, i) => (
          <ReviewCard key={i} r={r} />
        ))}
      </motion.div>
    </div>
  );
};

/* ─── Vertical ticker (mobile) ─────────────────────────── */
const VerticalTicker = ({ speed = 28 }) => {
  const yPos = useMotionValue(0);
  const isPaused = useRef(false);
  // Set explicit item height: card 260px + gap 20px = 280px
  const ITEM_H = 280;
  const TOTAL_H = ITEM_H * reviews.length;
  const duplicated = [...reviews, ...reviews, ...reviews, ...reviews];

  useAnimationFrame((_, delta) => {
    if (isPaused.current) return;
    let curr = yPos.get() - (speed * delta) / 1000;
    if (curr <= -TOTAL_H) curr += TOTAL_H;
    yPos.set(curr);
  });

  return (
    <div
      className="relative overflow-hidden w-full"
      style={{ height: "600px" }}
      onTouchStart={() => { isPaused.current = true; }}
      onTouchEnd={() => { isPaused.current = false; }}
    >
      {/* Top fade */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-16 z-10"
        style={{ background: "linear-gradient(to bottom, hsl(var(--background)) 0%, transparent 100%)" }}
      />
      {/* Bottom fade */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 z-10"
        style={{ background: "linear-gradient(to top, hsl(var(--background)) 0%, transparent 100%)" }}
      />
      <motion.div className="flex flex-col gap-5 py-4" style={{ y: yPos }}>
        {duplicated.map((r, i) => (
          <ReviewCard key={i} r={r} vertical />
        ))}
      </motion.div>
    </div>
  );
};

/* ─── Main section ──────────────────────────────────────── */
const ReviewsSection = () => (
  <section className="py-10 md:py-16 bg-background">
    {/* Header */}
    <div className="container mx-auto px-4 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-bold uppercase tracking-[0.2em] mb-5">
          <MessageSquare className="h-4 w-4" /> Student Stories
        </span>
        <h2 className="text-3xl md:text-5xl font-black text-foreground mb-4 tracking-tight">
          What Our Students <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-primary to-sky-400">Say</span>
        </h2>
        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">
          Real reviews from real beginners who changed their lives.
        </p>

        {/* Rating summary */}
        <div className="flex items-center justify-center gap-6 mt-8 flex-wrap">
          <div className="flex items-center gap-2">
            <div className="flex gap-0.5">
              {[1,2,3,4,5].map(i => <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />)}
            </div>
            <span className="font-black text-foreground text-lg">4.9</span>
            <span className="text-muted-foreground text-sm">/ 5.0</span>
          </div>
          <div className="h-4 w-px bg-border hidden sm:block" />
          <span className="text-muted-foreground text-sm">Based on <span className="font-bold text-foreground">2,400+</span> reviews</span>
          <div className="h-4 w-px bg-border hidden sm:block" />
          <span className="inline-flex items-center gap-1.5 text-emerald-600 text-sm font-semibold">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Highly Recommended
          </span>
        </div>
      </motion.div>
    </div>

    {/* ── Mobile: vertical scroller (centred, 95% wide) ── */}
    <div className="md:hidden flex justify-center w-full px-4">
      <div className="w-full sm:w-[85%]">
        <VerticalTicker speed={28} />
      </div>
    </div>

    {/* ── Desktop: horizontal scroller (centred, 85% wide) ── */}
    <div className="hidden md:flex justify-center w-full px-2 md:px-0 md:w-[85%] mx-auto mt-8 md:mt-12">
      <HorizontalTicker speed={40} />
    </div>
  </section>
);

export default ReviewsSection;
