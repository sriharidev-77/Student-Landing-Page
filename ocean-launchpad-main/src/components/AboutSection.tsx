import { motion } from "framer-motion";
import { Award, Users, MapPin, Calendar } from "lucide-react";
import iconLogo from "@/assets/oa-icon-logo.png";

const stats = [
  { icon: Calendar, value: "15+", label: "Years of Excellence" },
  { icon: Users, value: "10,000+", label: "Students Trained" },
  { icon: Award, value: "ISO 9001", label: "Certified Institution" },
  { icon: MapPin, value: "Pondicherry", label: "Prime Location" },
];

const AboutSection = () => (
  <section className="py-20 md:py-28 bg-card">
    <div className="container mx-auto px-4 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto text-center mb-14"
      >
        <img src={iconLogo} alt="Ocean Academy" className="h-16 w-auto mx-auto mb-6" />
        <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
          About Ocean Academy
        </h2>
        <p className="text-muted-foreground text-lg">
          Founded by <span className="font-semibold text-foreground">Karthik Bala</span>,
          Ocean Academy has been a beacon of quality IT education in Pondicherry for over
          15 years, transforming absolute beginners into confident tech professionals.
        </p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-ocean-light/50 rounded-2xl p-6 text-center card-hover-lift"
          >
            <s.icon className="h-8 w-8 text-primary mx-auto mb-3" />
            <div className="text-2xl md:text-3xl font-extrabold text-foreground">{s.value}</div>
            <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default AboutSection;
