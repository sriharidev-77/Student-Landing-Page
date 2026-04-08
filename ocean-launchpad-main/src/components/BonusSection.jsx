import { motion } from "framer-motion";
import { BookOpen, Users, Briefcase, FolderGit2, CheckCircle2, Award } from "lucide-react";

const advantages = [
  { 
    icon: BookOpen, 
    title: "World-Class Curriculum", 
    desc: "Learn from up-to-date syllabuses designed by industry experts with hands-on case studies and interactive learning.",
    color: "from-blue-500 to-cyan-400",
    glow: "0 0 20px rgba(59,130,246,0.2)"
  },
  { 
    icon: Users, 
    title: "Expert Mentorship", 
    desc: "Get personalized 1-on-1 guidance from professionals who have years of real-world experience. Clear your doubts on the spot.",
    color: "from-violet-500 to-purple-400",
    glow: "0 0 20px rgba(139,92,246,0.2)"
  },
  { 
    icon: Briefcase, 
    title: "Placement Assistance", 
    desc: "We help you build your resume, prepare for interviews, and secure jobs at top IT firms with our massive hiring network.",
    color: "from-emerald-500 to-green-400",
    glow: "0 0 20px rgba(16,185,129,0.2)"
  },
  { 
    icon: FolderGit2, 
    title: "Real-World Portfolio", 
    desc: "Don't just learn theory. Build professional-grade, deployable projects to showcase your skills to potential employers.",
    color: "from-amber-500 to-yellow-400",
    glow: "0 0 20px rgba(245,158,11,0.2)"
  },
];

const BonusSection = () => {
  return (
    <section 
      id="advantages" 
      className="py-10 md:py-16 relative overflow-hidden bg-background"
    >
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-bold uppercase tracking-[0.2em] mb-5">
            <Award className="h-4 w-4" /> The Ocean Academy Edge
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-foreground mb-4 tracking-tight">
            Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-primary to-sky-400">Ocean Academy?</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">
            We don't just teach—we transform careers. Join thousands of professionals who have trusted us to elevate their future.
          </p>
        </motion.div>

        {/* Advantages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto px-2">
          {advantages.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -8, boxShadow: s.glow, transition: { duration: 0.3 } }}
              className="group relative rounded-3xl border border-border bg-card p-6 md:p-8 overflow-hidden hover:border-primary/40 transition-colors duration-300"
            >
              {/* Card Corner Glow */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              
              <div className="flex items-start justify-between mb-6 relative z-10">
                <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <s.icon className="h-7 w-7 text-white" />
                </div>
              </div>

              <div className="relative z-10">
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                  {s.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-line">
                  {s.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Verification Strip */}
        <motion.div 
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           transition={{ delay: 0.5 }}
           className="mt-16 flex flex-wrap justify-center items-center gap-6 text-sm text-muted-foreground/80 font-medium"
        >
          <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> ISO 9001:2015 Certified</span>
          <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> 100% Placement Support</span>
          <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Lifetime Access</span>
        </motion.div>
      </div>
    </section>
  );
};

export default BonusSection;
