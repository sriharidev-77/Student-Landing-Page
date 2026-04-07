import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const StickyBar = () => {
  const [visible, setVisible] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => {
    setVisible(v > 600);
  });

  const scrollToRegister = () => {
    document.getElementById("register")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: visible ? 0 : 100 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="fixed bottom-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-lg border-t border-border py-3 px-4"
    >
      <div className="container mx-auto flex items-center justify-between">
        <div className="hidden sm:block">
          <p className="font-bold text-foreground text-sm">Plus Two Bridge Course</p>
          <p className="text-muted-foreground text-xs">Limited seats — Enroll now!</p>
        </div>
        <Button onClick={scrollToRegister} size="lg" className="glow-pulse font-bold w-full sm:w-auto">
          Join Now <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </motion.div>
  );
};

export default StickyBar;
