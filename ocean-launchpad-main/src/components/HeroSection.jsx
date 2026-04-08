"use client";

import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, Eye, Sparkles, Shield, Clock } from "lucide-react";
import { useEffect, useRef, useState, useCallback } from "react";
import logo from "@/assets/oa-full-logo.png";

/* ─── Particle field ─────────────────────────────────────── */
const PARTICLES = Array.from({ length: 180 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 0.4,
  duration: Math.random() * 22 + 12,
  delay: Math.random() * 12,
  opacity: Math.random() * 0.6 + 0.08,
}));

const ParticleField = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {PARTICLES.map((p) => (
      <motion.div
        key={p.id}
        className="absolute rounded-full bg-white"
        style={{
          left: `${p.x}%`,
          top: `${p.y}%`,
          width: p.size,
          height: p.size,
          opacity: p.opacity,
        }}
        animate={{
          y: [0, -60, 0],
          x: [0, Math.random() * 30 - 15, 0],
          opacity: [p.opacity, p.opacity * 2.5, p.opacity],
        }}
        transition={{
          duration: p.duration,
          delay: p.delay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    ))}
  </div>
);

/* ─── Animated grid overlay ──────────────────────────────── */
const GridOverlay = () => (
  <motion.div
    className="absolute inset-0 pointer-events-none"
    style={{
      backgroundImage: `
        linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
      `,
      backgroundSize: "80px 80px",
    }}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 2 }}
  />
);

/* ─── Floating orbs (enhanced) ───────────────────────────── */
const Orb = ({
  className,
  delay,
  path,
  style,
}) => (
  <motion.div
    className={`absolute rounded-full blur-3xl ${className}`}
    style={style}
    animate={{ x: path.x, y: path.y, scale: [1, 1.15, 0.92, 1] }}
    transition={{ duration: 18, repeat: Infinity, delay, ease: "easeInOut" }}
  />
);


/* ─── Magnetic Button ────────────────────────────────────── */
const MagneticButton = ({
  children,
  onClick,
  primary,
}) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });
  const bounds = useRef({ left: 0, top: 0, width: 0, height: 0 });

  const handleEnter = useCallback(() => {
    if (ref.current) bounds.current = ref.current.getBoundingClientRect();
  }, []);

  const handleMove = useCallback(
    (e) => {
      const { left, top, width, height } = bounds.current;
      if (width === 0) return; // ignore before mouse enters properly
      x.set((e.clientX - left - width / 2) * 0.25);
      y.set((e.clientY - top - height / 2) * 0.25);
    },
    [x, y]
  );
  const handleLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  if (primary) {
    return (
      <motion.button
        ref={ref}
        onMouseEnter={handleEnter}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        onClick={onClick}
        style={{ x: springX, y: springY }}
        whileTap={{ scale: 0.97 }}
        className="relative group overflow-hidden px-8 py-4 rounded-2xl font-bold text-lg text-white"
      >
        {/* animated gradient bg */}
        <motion.span
          className="absolute inset-0 rounded-2xl"
          style={{
            background:
              "linear-gradient(135deg, hsl(200,100%,55%) 0%, hsl(220,95%,60%) 50%, hsl(260,90%,65%) 100%)",
          }}
          animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
          transition={{ duration: 5, repeat: Infinity }}
        />
        {/* shimmer */}
        <motion.span
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background:
              "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.25) 50%, transparent 60%)",
          }}
          animate={{ backgroundPosition: ["-100% 0", "200% 0"] }}
          transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 0.8 }}
        />
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </motion.button>
    );
  }

  return (
    <motion.button
      ref={ref}
      onMouseEnter={handleEnter}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.97 }}
      className="relative group px-8 py-4 rounded-2xl font-semibold text-lg text-white/80 hover:text-white transition-colors duration-300"
      whileHover={{ scale: 1.02 }}
    >
      <span
        className="absolute inset-0 rounded-2xl border border-white/20 group-hover:border-white/40 transition-colors duration-300"
        style={{ backdropFilter: "blur(12px)", background: "rgba(255,255,255,0.05)" }}
      />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </motion.button>
  );
};

/* ─── Split text char animation ──────────────────────────── */
const SplitText = ({
  text,
  className,
  delay = 0,
}) => {
  const chars = text.split("");
  return (
    <span className={className} aria-label={text}>
      {chars.map((char, i) => (
        <motion.span
          key={i}
          className="inline-block"
          style={{ whiteSpace: char === " " ? "pre" : undefined }}
          initial={{ opacity: 0, y: 40, rotateX: -45, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
          transition={{
            duration: 0.5,
            delay: delay + i * 0.028,
            ease: [0.215, 0.61, 0.355, 1],
          }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
};

/* ─── Stats ticker ───────────────────────────────────────── */
const stats = [
  { icon: <Shield className="w-4 h-4" />, label: "ISO 9001:2015 Certified" },
  { icon: <Sparkles className="w-4 h-4" />, label: "15 Years of Excellence" },
  { icon: <Clock className="w-4 h-4" />, label: "3-Month Intensive" },
];

const StatsBadge = () => (
  <div className="flex flex-wrap justify-center items-center gap-y-3 gap-x-4 md:gap-x-6 px-5 py-3 md:py-2.5 rounded-2xl md:rounded-full border border-white/15 text-xs md:text-sm text-white/70 font-medium"
    style={{ backdropFilter: "blur(16px)", background: "rgba(255,255,255,0.07)" }}>
    {stats.map((s, i) => (
      <span key={i} className="flex items-center gap-1.5 whitespace-nowrap">
        <span className="text-sky-400">{s.icon}</span>
        {s.label}
        {i < stats.length - 1 && <span className="ml-4 md:ml-5 text-white/20 hidden md:inline">|</span>}
      </span>
    ))}
  </div> 
);

/* ─── Glowing accent line ────────────────────────────────── */
const AccentLine = () => (
  <motion.div
    className="mx-auto mb-8 h-px max-w-xs"
    style={{
      background: "linear-gradient(90deg, transparent, hsl(200,100%,70%), transparent)",
    }}
    initial={{ scaleX: 0, opacity: 0 }}
    animate={{ scaleX: 1, opacity: 1 }}
    transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }}
  />
);

/* ─── Hero ───────────────────────────────────────────────── */
const HeroSection = () => {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);

  /* parallax tilt on mouse */
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const sRotX = useSpring(rotX, { stiffness: 60, damping: 18 });
  const sRotY = useSpring(rotY, { stiffness: 60, damping: 18 });

  const handleMouseMove = (e) => {
    const { clientX, clientY, currentTarget } = e;
    const { width, height, left, top } = currentTarget.getBoundingClientRect();
    rotY.set(((clientX - left) / width - 0.5) * 6);
    rotX.set(-((clientY - top) / height - 0.5) * 4);
  };
  const handleMouseLeave = () => { rotX.set(0); rotY.set(0); };

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden pb-14 md:pb-18"
      style={{
        background:
          "radial-gradient(ellipse 80% 70% at 20% 10%, hsl(220,80%,20%) 0%, hsl(230,70%,14%) 50%, hsl(245,65%,10%) 100%)",
      }}
    >
      {/* Ambient blobs */}
      <Orb
        className="w-[520px] h-[520px] opacity-20"
        style={{ background: "hsl(200,100%,60%)", top: "-120px", left: "-160px" }}
        delay={0}
        path={{ x: [0, 50, -20, 0], y: [0, -40, 30, 0] }}
      />
      <Orb
        className="w-[420px] h-[420px] opacity-15"
        style={{ background: "hsl(260,90%,65%)", bottom: "-80px", right: "-100px" }}
        delay={4}
        path={{ x: [0, -40, 20, 0], y: [0, 30, -20, 0] }}
      />
      <Orb
        className="w-[280px] h-[280px] opacity-20"
        style={{ background: "hsl(190,100%,55%)", top: "55%", left: "40%" }}
        delay={7}
        path={{ x: [0, 30, -10, 0], y: [0, -25, 15, 0] }}
      />

      {/* Particles + grid */}
      <ParticleField />
      <GridOverlay />

      <motion.div
        className="container mx-auto px-6 md:px-12 relative z-10 pt-8 md:pt-12 pb-16 md:pb-20 will-change-transform"
        style={{ rotateX: sRotX, rotateY: sRotY, transformStyle: "preserve-3d", perspective: 1200 }}
      >
        <div className="max-w-7xl mx-auto text-center">

          {/* Logo in Hero */}
          <motion.div
            className="flex justify-center mb-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <img src={logo} alt="Ocean Academy Logo" className="h-28 md:h-40 brightness-0 invert opacity-90" />
          </motion.div>

          {/* Stats badge */}
          <motion.div
            className="mb-10 flex justify-center"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <StatsBadge />
          </motion.div>

          {/* Accent line */}
          <AccentLine />

          {/* Headline */}
          <div className="mb-6 py-6 -my-6 px-8 -mx-8">
            <h1 className="font-extrabold tracking-tight leading-[1.08]" style={{ perspective: "800px" }}>

              {/* Line 1 — blue aurora breathing glow */}
              <span
                className="block text-3xl sm:text-4xl md:text-7xl mb-2 md:mb-4 px-2"
                style={{ animation: "glowBlue 4s ease-in-out infinite" }}
              >
                <SplitText text="The AI Era Won't Wait for College." delay={0.1} />
              </span>

              {/* Line 2 — white luminance pulse */}
              <span
                className="block text-3xl sm:text-4xl md:text-7xl text-white/90 mb-4 px-2"
                style={{ animation: "glowWhite 4s ease-in-out 0.6s infinite" }}
              >
                <SplitText text="Neither Should You." delay={0.4} />
              </span>

              {/* Line 3 — white luminance pulse (offset) */}
              {/* <span
                className="block text-4xl sm:text-5xl md:text-7xl text-white/90"
                style={{ animation: "glowWhite 4s ease-in-out 1.2s infinite" }}
              >
                <SplitText text="to Start Your Tech Journey!" delay={0.75} />
              </span> */}
            </h1>

            <style>{`
              @keyframes glowBlue {
                0%, 100% {
                  color: hsl(200, 85%, 75%);
                  text-shadow:
                    0 0 12px hsl(200 100% 70% / 0.0),
                    0 0 40px hsl(200 100% 65% / 0.0);
                }
                50% {
                  color: hsl(200, 95%, 85%);
                  text-shadow:
                    0 0 12px hsl(200 100% 70% / 0.7),
                    0 0 40px hsl(200 100% 65% / 0.4),
                    0 0 80px hsl(220 90% 65% / 0.2);
                }
              }
              @keyframes glowWhite {
                0%, 100% {
                  text-shadow:
                    0 0 10px rgba(255,255,255,0.0),
                    0 0 30px rgba(180,210,255,0.0);
                }
                50% {
                  text-shadow:
                    0 0 10px rgba(255,255,255,0.35),
                    0 0 30px rgba(180,210,255,0.25),
                    0 0 70px rgba(140,180,255,0.12);
                }
              }
            `}</style>
          </div>

          {/* Subtext */}
          <motion.p
            className="text-lg md:text-xl text-white/55 max-w-4xl mx-auto mb-4 leading-relaxed"
            initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 1.3, ease: "easeOut" }}
          >
            Master{" "}
            <span className="text-sky-300 font-semibold">Programming + AI Skills</span>
            {" "}in just{" "}
            <span className="text-sky-300 font-semibold">3 Months</span> before your classmates even unpack.. The ultimate beginner-friendly intensive training to kickstart your IT career.
          </motion.p>

          {/* Divider */}
          <motion.div
            className="mx-auto mb-10 h-px max-w-[120px]"
            style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)" }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 1.6 }}
          />

          {/* CTA row */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.65, ease: "easeOut" }}
          >
            <MagneticButton primary onClick={() => scrollTo("register")}>
              Claim Your Spot Now <ArrowRight className="w-5 h-5" />
            </MagneticButton>
            <MagneticButton onClick={() => scrollTo("curriculum")}>
              <Eye className="w-5 h-5" /> View Curriculum
            </MagneticButton>
          </motion.div>

          {/* Social proof micro-line */}
          <motion.p
            className="mt-8 text-sm text-white/30 tracking-wide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2.1 }}
          >
             &nbsp;Trusted by 10,000+ students since 2009 &bull; Next batch starts soon
          </motion.p>
        </div>
      </motion.div>

      {/* Bottom glow edge */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, hsl(245,65%,10%) 0%, transparent 100%)",
        }}
      />
    </section>
  );
};

export default HeroSection;