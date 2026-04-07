import { motion } from "framer-motion";
import { Video, UserCheck, Compass, FolderGit2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const bonuses = [
  { icon: Video, title: "Live Daily Problem Solving Sessions", value: "₹5,000" },
  { icon: UserCheck, title: "1-on-1 Mentorship", value: "₹8,000" },
  { icon: Compass, title: "Career Guidance & Counselling", value: "₹3,000" },
  { icon: FolderGit2, title: "Hands-on Real Projects", value: "₹7,000" },
];

const BonusSection = () => {
  const scrollToRegister = () => {
    document.getElementById("register")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-20 md:py-28 bg-card">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-3">
            Bonus Value You Get
          </h2>
          <p className="text-muted-foreground text-lg">
            Everything included when you join the Bridge Course
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto space-y-4 mb-10">
          {bonuses.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center justify-between p-5 rounded-xl bg-background border border-border"
            >
              <div className="flex items-center gap-4">
                <CheckCircle2 className="h-6 w-6 text-success shrink-0" />
                <div className="flex items-center gap-3">
                  <b.icon className="h-5 w-5 text-primary shrink-0" />
                  <span className="font-semibold text-foreground">{b.title}</span>
                </div>
              </div>
              <span className="text-muted-foreground line-through text-sm">{b.value}</span>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Button onClick={scrollToRegister} size="lg" className="glow-pulse text-lg px-10 py-6 font-bold rounded-xl">
            Join Today — All Included Free!
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BonusSection;
