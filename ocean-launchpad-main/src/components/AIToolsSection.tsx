import { motion } from "framer-motion";

const tools = [
  "ChatGPT", "GitHub Copilot", "Gemini", "Claude", "Cursor AI",
  "Perplexity", "Replit AI", "Tabnine", "Codeium", "Lovable",
];

const AIToolsSection = () => (
  <section className="py-20 md:py-24 bg-gradient-to-br from-[hsl(220,70%,12%)] to-[hsl(240,55%,20%)] overflow-hidden">
    <div className="container mx-auto px-4 md:px-8 text-center mb-10">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-extrabold text-primary-foreground mb-3"
      >
        Supercharge Your Coding with AI
      </motion.h2>
      <p className="text-primary-foreground/60 text-lg">Learn 10+ industry-leading AI tools</p>
    </div>

    <div className="relative">
      <div className="flex marquee whitespace-nowrap">
        {[...tools, ...tools].map((t, i) => (
          <div
            key={i}
            className="inline-flex items-center mx-4 px-8 py-4 rounded-2xl glass text-primary-foreground font-semibold text-lg shrink-0"
          >
            {t}
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default AIToolsSection;
