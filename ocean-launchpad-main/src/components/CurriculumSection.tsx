import { motion } from "framer-motion";
import { Code, Brain, Terminal, Database, Lightbulb, Sparkles } from "lucide-react";

const modules = [
  { icon: Code, title: "Programming Fundamentals", desc: "Variables, loops, conditionals & logic building from scratch." },
  { icon: Brain, title: "Problem Solving Techniques", desc: "Flowcharts, pseudocode & structured thinking methodologies." },
  { icon: Terminal, title: "Core Programming (Python)", desc: "Hands-on coding with real-world mini projects." },
  { icon: Database, title: "Data Structures Basics", desc: "Arrays, strings, stacks & fundamental data organization." },
  { icon: Lightbulb, title: "Logic Building & Practice", desc: "Daily problem-solving drills to sharpen your mind." },
  { icon: Sparkles, title: "AI Assisted Coding", desc: "Learn AI tools to code faster & boost productivity." },
];

const CurriculumSection = () => (
  <section id="curriculum" className="py-20 md:py-28 bg-background">
    <div className="container mx-auto px-4 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-3">
          What You Will Learn
        </h2>
        <p className="text-muted-foreground text-lg">
          A comprehensive 3-month curriculum designed for absolute beginners
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {modules.map((m, i) => (
          <motion.div
            key={m.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="bg-card rounded-2xl p-6 border border-border card-hover-lift"
          >
            <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
              <m.icon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">{m.title}</h3>
            <p className="text-muted-foreground text-sm">{m.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default CurriculumSection;
