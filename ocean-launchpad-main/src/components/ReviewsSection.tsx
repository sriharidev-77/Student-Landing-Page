import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback } from "react";

const reviews = [
  { name: "Arun Kumar", stream: "+2 Science", text: "I had zero coding experience. After the Bridge Course, I felt more prepared than my college batchmates on Day 1. Best decision ever!" },
  { name: "Priya S.", stream: "+2 Commerce", text: "I never thought I could code coming from a Commerce background. Ocean Academy made it easy and fun. Highly recommend!" },
  { name: "Mohamed Riyaz", stream: "+2 Vocational", text: "The mentors are incredibly patient. The daily problem-solving sessions transformed my logical thinking completely." },
  { name: "Divya R.", stream: "+2 Science", text: "Learning AI tools alongside Python gave me a huge head start. I'm now confidently building projects on my own." },
  { name: "Karthik V.", stream: "+2 Commerce", text: "The 1-on-1 mentorship helped me overcome my fear of technology. Ocean Academy is truly life-changing!" },
];

const ReviewsSection = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-3">
            What Our Students Say
          </h2>
          <p className="text-muted-foreground text-lg">Real reviews from real beginners</p>
        </motion.div>

        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6">
              {reviews.map((r, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="flex-[0_0_90%] sm:flex-[0_0_45%] lg:flex-[0_0_30%] min-w-0"
                >
                  <div className="bg-card border border-border rounded-2xl p-6 h-full flex flex-col">
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <Star key={j} className="h-4 w-4 fill-gold text-gold" />
                      ))}
                    </div>
                    <p className="text-foreground text-sm flex-1 mb-4">"{r.text}"</p>
                    <div>
                      <div className="font-bold text-foreground">{r.name}</div>
                      <div className="text-xs text-muted-foreground">{r.stream}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="flex justify-center gap-4 mt-8">
            <button onClick={scrollPrev} className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors">
              <ChevronLeft className="h-5 w-5 text-primary" />
            </button>
            <button onClick={scrollNext} className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors">
              <ChevronRight className="h-5 w-5 text-primary" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
