import { motion, useScroll, useTransform } from "framer-motion";
import { Code, Brain, Terminal, Database, Lightbulb, Sparkles, BookOpen, ChevronRight } from "lucide-react";
import { useRef } from "react";

const modules = [
  { icon: Code, title: "Programming Fundamentals", desc: "Variables, loops, conditionals & logic building from scratch.", color: "text-blue-500", bg: "bg-blue-500/10", glow: "0 0 0 1px rgba(59,130,246,0.5), 0 8px 32px rgba(59,130,246,0.18)" },
  { icon: Brain, title: "Problem Solving Techniques", desc: "Flowcharts, pseudocode & structured thinking methodologies.", color: "text-violet-500", bg: "bg-violet-500/10", glow: "0 0 0 1px rgba(139,92,246,0.5), 0 8px 32px rgba(139,92,246,0.18)" },
  { icon: Terminal, title: "Core Programming (Python)", desc: "Hands-on coding with real-world mini projects.", color: "text-emerald-500", bg: "bg-emerald-500/10", glow: "0 0 0 1px rgba(16,185,129,0.5), 0 8px 32px rgba(16,185,129,0.18)" },
  { icon: Database, title: "Data Structures Basics", desc: "Arrays, strings, stacks & fundamental data organization.", color: "text-amber-500", bg: "bg-amber-500/10", glow: "0 0 0 1px rgba(245,158,11,0.5), 0 8px 32px rgba(245,158,11,0.18)" },
  { icon: Lightbulb, title: "Logic Building & Practice", desc: "Daily problem-solving drills to sharpen your mind.", color: "text-rose-500", bg: "bg-rose-500/10", glow: "0 0 0 1px rgba(244,63,94,0.5), 0 8px 32px rgba(244,63,94,0.18)" },
  { icon: Sparkles, title: "AI Assisted Coding", desc: "Learn AI tools to code faster & boost productivity.", color: "text-indigo-500", bg: "bg-indigo-500/10", glow: "0 0 0 1px rgba(99,102,241,0.5), 0 8px 32px rgba(99,102,241,0.18)" },
];

const CurriculumSection = () => {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="curriculum" className="py-10 md:py-16 relative bg-background overflow-hidden">
      {/* Background Orbs */}
      <div className="pointer-events-none absolute top-40 -left-20 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-40 -right-20 w-[500px] h-[500px] rounded-full bg-accent/5 blur-[120px]" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-5xl">
        {/* Header */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-16 md:mb-24"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/25 bg-primary/8 text-primary text-xs font-semibold uppercase tracking-widest mb-5">
            <BookOpen className="h-4 w-4" /> Curriculum Roadmap
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-foreground mb-4 tracking-tight">
            Your Pathway to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-primary to-sky-400">Mastery</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A comprehensive, step-by-step journey designed to take you from absolute beginner to confident tech professional.
          </p>
        </motion.div>

        {/* Timeline Roadmap */}
        <div className="relative" ref={containerRef}>
          {/* Central Line Base */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-1 bg-border -translate-x-1/2 rounded-full" />
          
          {/* Animated Glowing Fill Line */}
          <motion.div 
            className="absolute left-6 md:left-1/2 top-0 w-1 bg-primary -translate-x-1/2 rounded-full origin-top"
            style={{ scaleY: lineHeight, filter: "drop-shadow(0 0 8px hsl(var(--primary)))" }}
          />

          <div className="space-y-10 md:space-y-0">
            {modules.map((m, i) => {
              const isEven = i % 2 === 0;
              return (
                <div key={m.title} className={`relative flex flex-col md:flex-row items-start md:items-center md:justify-between ${isEven ? "md:flex-row-reverse" : ""}`}>
                  
                  {/* Glowing Node */}
                  <div className="absolute left-6 md:left-1/2 top-6 md:top-1/2 w-8 h-8 -translate-x-1/2 md:-translate-y-1/2 rounded-full bg-background border-4 border-primary z-10 flex items-center justify-center shadow-[0_0_15px_hsl(var(--primary)/0.5)]">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>

                  {/* Empty space block for spacing logic on desktop */}
                  <div className="hidden md:block md:w-5/12" />

                  {/* Card Container */}
                  <div className="w-full pl-16 md:pl-0 md:w-5/12 md:py-6">
                    <motion.div 
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ margin: "-50px", once: true }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                      whileHover={{ y: -5, transition: { duration: 0.2 }, scale: 1.02 }}
                      className="relative group rounded-2xl border border-white/10 p-5 md:p-6 cursor-default transition-all duration-300 overflow-hidden shadow-2xl hover:border-white/40 hover:shadow-[0_0_40px_rgba(56,189,248,0.6)] bg-gradient-to-r from-blue-700 via-primary to-sky-400"
                    >
                      {/* Faint Module Number Graphic */}
                      <div className="absolute -bottom-6 -right-2 text-[100px] leading-none font-black text-white/20 pointer-events-none select-none transition-colors duration-500 group-hover:text-white/40">
                        {String(i + 1).padStart(2, '0')}
                      </div>

                      <div className="flex items-start gap-4 md:gap-5 relative z-10 w-full">
                        <div className={`shrink-0 inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white relative group-hover:scale-110 transition-transform duration-300 shadow-xl`}>
                           <m.icon className={`h-7 w-7 ${m.color} relative z-10`} />
                        </div>
                        
                        <div className="flex-1">
                          <h3 className="text-lg md:text-xl font-bold text-white mb-1.5 tracking-tight relative z-10">
                            {m.title}
                          </h3>
                          <p className="text-white/70 text-sm md:text-base leading-relaxed relative z-10 group-hover:text-white/90 transition-colors duration-300">
                            {m.desc}
                          </p>

                          {/* Interactive Element on Hover */}
                          <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-white opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 relative z-10">
                            Explore Module <ChevronRight className="w-3.5 h-3.5" />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CurriculumSection;
