import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "Do I need any prior coding experience?", a: "Absolutely not! This course is designed for complete beginners with zero programming background. We start from the very basics." },
  { q: "What programming languages will I learn?", a: "The primary focus is on Python, which is the best language for beginners. You'll also learn fundamental concepts that apply to all languages." },
  { q: "Where are the classes held?", a: "Classes are held at our campus: No. 10, 45 Feet Road, Saram, Pondicherry. We offer an immersive, in-person learning experience." },
  { q: "What is the duration and schedule?", a: "The Bridge Course is a 3-month intensive program with daily classes. Exact timings will be shared upon registration." },
  { q: "Will I get a certificate?", a: "Yes! Upon successful completion, you'll receive a certificate from Ocean Academy, an ISO 9001:2015 certified institution." },
  { q: "Can Commerce or Vocational students join?", a: "Yes! Students from any +2 stream — Science, Commerce, or Vocational — are welcome. No specific academic background is required." },
];

const FAQSection = () => (
  <section className="py-10 md:py-16 bg-card">
    <div className="container mx-auto px-4 md:px-8 max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-black text-foreground mb-4 tracking-tight">
          Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-primary to-sky-400">Questions</span>
        </h2>
      </motion.div>

      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((f, i) => (
          <AccordionItem key={i} value={`faq-${i}`} className="border border-border rounded-xl px-5 bg-background">
            <AccordionTrigger className="text-foreground font-semibold text-left hover:no-underline">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export default FAQSection;
