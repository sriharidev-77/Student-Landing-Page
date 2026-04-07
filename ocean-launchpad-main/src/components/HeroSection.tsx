import { motion } from "framer-motion";
import { ArrowRight, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

const FloatingOrb = ({ className, delay }: { className: string; delay: number }) => (
  <motion.div
    className={`absolute rounded-full blur-3xl opacity-30 ${className}`}
    animate={{
      x: [0, 40, -20, 0],
      y: [0, -30, 20, 0],
      scale: [1, 1.2, 0.9, 1],
    }}
    transition={{ duration: 12, repeat: Infinity, delay, ease: "easeInOut" }}
  />
);

const HeroSection = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-[hsl(220,70%,12%)] via-[hsl(230,65%,18%)] to-[hsl(245,60%,22%)]">
      <FloatingOrb className="w-96 h-96 bg-ocean-glow top-10 -left-20" delay={0} />
      <FloatingOrb className="w-80 h-80 bg-accent top-1/2 right-0" delay={3} />
      <FloatingOrb className="w-64 h-64 bg-ocean top-3/4 left-1/3" delay={6} />

      <div className="container mx-auto px-4 md:px-8 relative z-10 py-20 md:py-32">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.15 } },
          }}
        >
          <motion.div
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80 } } }}
            className="inline-block mb-6 px-4 py-1.5 rounded-full glass text-sm font-medium text-primary-foreground/90"
          >
            🎓 ISO 9001:2015 Certified Institution &bull; 15 Years of Excellence
          </motion.div>

          <motion.h1
            variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 70 } } }}
            className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-tight text-gradient-hero mb-6"
          >
            Completed +2?{" "}
            <span className="block">Don't Wait for College to</span>
            <span className="block">Start Your Tech Journey!</span>
          </motion.h1>

          <motion.p
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80 } } }}
            className="text-lg md:text-xl text-primary-foreground/70 max-w-2xl mx-auto mb-10"
          >
            Master Programming & Problem Solving in just 3 Months. The ultimate
            beginner-friendly intensive training to kickstart your IT career.
          </motion.p>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80 } } }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              size="lg"
              onClick={() => scrollTo("register")}
              className="glow-pulse text-lg px-8 py-6 font-bold rounded-xl"
            >
              Claim Your Spot Now <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollTo("curriculum")}
              className="glass text-lg px-8 py-6 font-semibold rounded-xl text-primary-foreground/90 hover:bg-white/20 border-white/20"
            >
              <Eye className="mr-2 h-5 w-5" /> View Curriculum
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
