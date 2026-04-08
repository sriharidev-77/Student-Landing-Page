import { motion } from "framer-motion";
import { BarChart3, Terminal, Layers, Brain, Flame } from "lucide-react";

const courses = [
  {
    title: "Data Analytics",
    desc: "Master data visualization, SQL, and business intelligence with industry-standard tools.",
    icon: BarChart3,
    color: "from-blue-500 to-cyan-400",
    shadow: "shadow-[0_0_30px_rgba(56,189,248,0.2)]",
    border: "group-hover:border-blue-500/50",
    glow: "group-hover:shadow-[0_0_30px_rgba(56,189,248,0.15)]"
  },
  {
    title: "Python Development",
    desc: "Build strong backend foundations, automation scripts, and master logical problem-solving.",
    icon: Terminal,
    color: "from-emerald-500 to-green-400",
    shadow: "shadow-[0_0_30px_rgba(52,211,153,0.2)]",
    border: "group-hover:border-emerald-500/50",
    glow: "group-hover:shadow-[0_0_30px_rgba(52,211,153,0.15)]"
  },
  {
    title: "MERN Stack",
    desc: "Dive into full-stack web development using MongoDB, Express, React, and Node.js.",
    icon: Layers,
    color: "from-purple-500 to-pink-400",
    shadow: "shadow-[0_0_30px_rgba(192,132,252,0.2)]",
    border: "group-hover:border-purple-500/50",
    glow: "group-hover:shadow-[0_0_30px_rgba(192,132,252,0.15)]"
  },
  {
    title: "AI & ML",
    desc: "Explore machine learning algorithms, deep learning, generative AI, and neural networks.",
    icon: Brain,
    color: "from-blue-600 to-sky-400",
    shadow: "shadow-[0_0_30px_rgba(2,132,199,0.2)]",
    border: "group-hover:border-primary/50",
    glow: "group-hover:shadow-[0_0_30px_rgba(2,132,199,0.15)]"
  }
];

const HotCoursesSection = () => {
  return (
    <section className="py-10 md:py-16 relative bg-background overflow-hidden border-t border-border/40">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-5">
            <Flame className="h-4 w-4" /> Trending Skills
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-foreground tracking-tight mb-4">
            Hot Courses in <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-primary to-sky-400">Ocean Academy</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Equip yourself with the most in-demand tech skills accelerating the current job market.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 max-w-7xl mx-auto">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className={`group relative rounded-3xl border border-border/60 bg-card p-8 transition-all duration-300 ${course.border} hover:bg-card/80 ${course.glow} z-10 flex flex-col items-center text-center`}
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 bg-gradient-to-br ${course.color} ${course.shadow} group-hover:scale-110 transition-transform duration-300`}>
                <course.icon className="h-8 w-8 text-white relative z-10 drop-shadow-sm" />
              </div>
              
              <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                {course.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {course.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HotCoursesSection;
