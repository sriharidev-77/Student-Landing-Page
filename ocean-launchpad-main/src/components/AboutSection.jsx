import { motion, useInView } from "framer-motion";
import { Award, Users, MapPin, Calendar, CheckCircle2, Quote } from "lucide-react";
import iconLogo from "@/assets/oa-icon-logo.png";
import { useRef, useEffect, useState } from "react";

/* ── Animated counter ─────────────────────────────────────── */
const useCounter = (target, duration = 1800, inView = false) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(ease * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target, duration]);
  return count;
};

const stats = [
  { icon: Calendar,  rawValue: 15,    suffix: "+", label: "Years of Excellence",  color: "from-blue-500 to-cyan-400",    bg: "bg-blue-500/10" },
  { icon: Users,     rawValue: 10000, suffix: "+", label: "Students Trained",     color: "from-violet-500 to-purple-400", bg: "bg-violet-500/10" },
  { icon: Award,     rawValue: null,  suffix: "",  label: "ISO 9001 Certified",   color: "from-amber-500 to-yellow-400",  bg: "bg-amber-500/10",  text: "ISO 9001" },
  { icon: MapPin,    rawValue: null,  suffix: "",  label: "Prime Location",       color: "from-emerald-500 to-green-400", bg: "bg-emerald-500/10", text: "Puducherry" },
];

const highlights = [
  "100% placement-focused curriculum",
  "Hands-on project-based learning",
  "Expert industry instructors",
  "Flexible batch timings",
  "Lifetime alumni support",
  "Certified by ISO 9001:2015",
];

/* ── Stat Card ────────────────────────────────────────────── */
const StatCard = ({
  s, i, inView,
}) => {
  const count = useCounter(s.rawValue ?? 0, 1600, inView);
  const displayValue = s.rawValue
    ? (s.rawValue >= 10000 ? `${(count / 1000).toFixed(count >= 10000 ? 0 : 1)}k` : `${count}`)
    : s.text;

  const glowColors = {
    "from-blue-500 to-cyan-400":     "0 0 0 1px rgba(59,130,246,0.5), 0 8px 32px rgba(59,130,246,0.18)",
    "from-violet-500 to-purple-400": "0 0 0 1px rgba(139,92,246,0.5), 0 8px 32px rgba(139,92,246,0.18)",
    "from-amber-500 to-yellow-400":  "0 0 0 1px rgba(245,158,11,0.5), 0 8px 32px rgba(245,158,11,0.18)",
    "from-emerald-500 to-green-400": "0 0 0 1px rgba(16,185,129,0.5), 0 8px 32px rgba(16,185,129,0.18)",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.12, duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -5, boxShadow: glowColors[s.color] ?? "", transition: { duration: 0.2 } }}
      className="relative group overflow-hidden rounded-2xl border border-border bg-card p-4 sm:p-6 text-center cursor-default flex flex-col items-center justify-center"
    >

      {/* icon circle */}
      <div className={`relative mx-auto mb-3 sm:mb-4 h-12 w-12 sm:h-14 sm:w-14 rounded-2xl ${s.bg} flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}>
        <s.icon className={`h-6 w-6 sm:h-7 sm:w-7 bg-gradient-to-br ${s.color} [background-clip:text] [-webkit-background-clip:text] [-webkit-text-fill-color:transparent]`} style={{ color: "hsl(var(--primary))" }} />
      </div>

      {/* value */}
      <div className={`font-black tracking-tight leading-none bg-gradient-to-br ${s.color} bg-clip-text text-transparent mb-1.5 break-words max-w-full ${s.rawValue === null ? "text-xl sm:text-2xl md:text-3xl" : "text-3xl sm:text-4xl"}`}>
        {displayValue}{s.suffix}
      </div>
      <div className="text-xs sm:text-sm text-muted-foreground font-medium leading-snug">{s.label}</div>

      {/* subtle grid texture */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg,rgba(255,255,255,0.5) 1px,transparent 1px)", backgroundSize: "20px 20px" }} />
    </motion.div>
  );
};

/* ── Main component ───────────────────────────────────────── */
const AboutSection = () => {
  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-80px" });

  return (
    <section className="py-10 md:py-16 bg-background relative overflow-hidden">
      {/* Subtle ambient orb */}
      <div className="pointer-events-none absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl will-change-transform" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-accent/5 blur-3xl will-change-transform" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">

        {/* ── Top heading ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/25 bg-primary/8 text-primary text-xs font-semibold uppercase tracking-widest mb-5">
            <Award className="h-3.5 w-3.5" /> Our Story
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-foreground tracking-tight mb-4">
            About Ocean <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-primary to-sky-400">Academy</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            15+ years of shaping careers. Thousands of success stories. One mission.
          </p>
        </motion.div>

        {/* ── Split layout ── */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">

          {/* Left — story */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Logo + badge */}
            <div className="flex items-center gap-4 mb-8">
              <div className="relative">
                <div className="absolute inset-0 rounded-2xl bg-primary/20 blur-xl" />
                <img src={iconLogo} alt="Ocean Academy" className="relative h-20 w-auto drop-shadow-xl" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium">Est. 2009</p>
                <p className="text-foreground font-bold text-lg leading-tight">Ocean Academy<br/>Puducherry</p>
              </div>
            </div>

            {/* Quote */}
            <div className="relative pl-5 border-l-2 border-primary/40 mb-8">
              <Quote className="absolute -top-1 -left-3 h-5 w-5 text-primary/50" />
              <p className="text-foreground/80 text-base md:text-lg leading-relaxed">
                Founded by <span className="font-bold text-foreground">Karthik Bala</span>, Ocean Academy has been a beacon of quality IT education in Puducherry for over <span className="text-primary font-semibold">15 years</span>, transforming absolute beginners into confident tech professionals ready for the industry.
              </p>
            </div>

            {/* Highlights */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {highlights.map((h, i) => (
                <motion.li
                  key={h}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.07 }}
                  className="flex items-center gap-2.5 text-sm text-foreground/80"
                >
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                  {h}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Right — visual accent card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden border border-border bg-gradient-to-br from-primary/10 via-card to-accent/10 p-8 md:p-10">
              {/* decorative rings */}
              <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full border border-primary/10" />
              <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full border border-primary/15" />

              <div className="relative z-10 space-y-6">
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-1">Our Mission</p>
                  <p className="text-foreground font-bold text-xl leading-snug">
                    "Bridging the gap between education and industry — one student at a time."
                  </p>
                </div>

                <div className="h-px bg-border" />

                <div className="space-y-4">
                  {[
                    { label: "Beginner → Job-Ready", value: 95, color: "bg-primary" },
                    { label: "Student Satisfaction", value: 98, color: "bg-violet-500" },
                    { label: "Placement Rate", value: 90, color: "bg-emerald-500" },
                  ].map((bar, i) => (
                    <div key={bar.label}>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="text-foreground/80 font-medium">{bar.label}</span>
                        <span className="text-foreground font-bold">{bar.value}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-muted overflow-hidden">
                        <motion.div
                          className={`h-full rounded-full ${bar.color}`}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${bar.value}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, delay: 0.3 + i * 0.15, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-primary/8 border border-primary/20 px-4 py-3">
                  <Award className="h-5 w-5 text-primary shrink-0" />
                  <p className="text-sm text-foreground/80 font-medium">
                    Recognized as Puducherry's <span className="text-primary font-bold">Top IT Training Institute</span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── Stats grid ── */}
        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {stats.map((s, i) => (
            <StatCard key={s.label} s={s} i={i} inView={statsInView} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default AboutSection;
