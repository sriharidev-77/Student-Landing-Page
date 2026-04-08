import { motion } from "framer-motion";
import { AlertTriangle, Target, Rocket, CheckCircle2 } from "lucide-react";

const WhyNeedCourseSection = () => {
  return (
    <section className="py-10 md:py-16 bg-background relative overflow-hidden">
      {/* Subtle Background Glow to match theme */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-6xl">
        
        {/* The Hook */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-6">
            <AlertTriangle className="h-4 w-4" /> The Brutal Truth
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-foreground mb-6 tracking-tight">
            1.5 Million Students Graduate Every Year.
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-primary to-sky-400 block mt-3 md:mt-4">
              Only 20% Are Actually Employable.
            </span>
          </h2>
        </motion.div>

        {/* The Story Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mb-16">
          
          {/* Box 1: The Problem (College Illusion) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 md:p-10 rounded-3xl border border-border/60 bg-card overflow-hidden group hover:border-primary/40 transition-colors duration-500 shadow-sm relative z-10 flex flex-col"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl pointer-events-none group-hover:bg-primary/10 transition-colors duration-500" />
            
            <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-slate-700 to-slate-600 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(100,116,139,0.2)] group-hover:scale-110 transition-transform duration-300">
              <Target className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors duration-300">
              The Degree Illusion
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              You grind for 4 years memorizing textbooks, passing exams, and finally getting that piece of paper. But when you step into a technical interview, you realize something terrifying: <strong>Colleges teach theory, but companies hire for practical skills.</strong>
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Without hands-on experience, your resume is just another piece of paper stacked under thousands of identical graduates fighting for the exact same entry-level position.
            </p>
          </motion.div>

          {/* Box 2: The Solution (Ocean Academy Framework) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 md:p-10 rounded-3xl border border-primary/20 bg-primary/5 overflow-hidden group hover:border-primary/50 hover:bg-card/80 transition-all duration-500 shadow-sm relative z-10 flex flex-col"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl pointer-events-none group-hover:bg-primary/20 transition-colors duration-500" />

            <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br from-blue-600 to-sky-400 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(2,132,199,0.2)] group-hover:scale-110 transition-transform duration-300`}>
              <Rocket className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors duration-300">
              The Unfair Advantage
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              The tech industry doesn't care about your college GPA; they only care about <strong>what you can build.</strong> At Ocean Academy, we bridge the massive gap between college education and exactly what IT Giants are looking for.
            </p>
            
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <CheckCircle2 className="h-6 w-6 text-primary shrink-0 drop-shadow-sm" />
                <span className="text-sm md:text-base text-foreground/90 leading-snug"><strong>Skip the outdated theory:</strong> 100% practical, project-based learning from day one.</span>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle2 className="h-6 w-6 text-primary shrink-0 drop-shadow-sm" />
                <span className="text-sm md:text-base text-foreground/90 leading-snug"><strong>Build a real portfolio:</strong> Create enterprise-grade applications companies actually want to see.</span>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle2 className="h-6 w-6 text-primary shrink-0 drop-shadow-sm" />
                <span className="text-sm md:text-base text-foreground/90 leading-snug"><strong>Crack the interview:</strong> Learn the exact frameworks and logic top companies use to hire.</span>
              </li>
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default WhyNeedCourseSection;
