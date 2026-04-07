import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { Play, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback } from "react";

const testimonials = [
  { name: "Sneha R.", course: "Bridge Course '24", quote: "From zero coding to building my own projects!", color: "from-blue-600 to-indigo-700" },
  { name: "Vikram K.", course: "Bridge Course '24", quote: "The best 3 months of my life. Changed my career path!", color: "from-violet-600 to-purple-700" },
  { name: "Anitha S.", course: "Bridge Course '23", quote: "AI tools training gave me an incredible edge.", color: "from-cyan-600 to-blue-700" },
  { name: "Ravi M.", course: "Bridge Course '24", quote: "Mentors are amazing. Truly beginner-friendly!", color: "from-teal-600 to-emerald-700" },
  { name: "Deepa L.", course: "Bridge Course '23", quote: "I started with fear and left with confidence.", color: "from-rose-600 to-pink-700" },
];

const VideoTestimonialsSection = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center", dragFree: true });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="py-20 md:py-28 bg-background overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-3">
            Student Success Stories
          </h2>
          <p className="text-muted-foreground text-lg">Watch real transformations from our students</p>
        </motion.div>

        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-5">
              {testimonials.map((t, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex-[0_0_55%] sm:flex-[0_0_35%] lg:flex-[0_0_22%] min-w-0"
                >
                  <div className={`relative aspect-[9/16] rounded-3xl overflow-hidden bg-gradient-to-br ${t.color} group cursor-pointer`}>
                    {/* Simulated video poster overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

                    {/* Play button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        whileHover={{ scale: 1.15 }}
                        whileTap={{ scale: 0.95 }}
                        className="h-16 w-16 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center group-hover:bg-white/30 transition-colors"
                      >
                        <Play className="h-7 w-7 text-primary-foreground fill-primary-foreground ml-1" />
                      </motion.div>
                    </div>

                    {/* Bottom info - glassmorphic */}
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <div className="glass rounded-2xl p-3">
                        <p className="text-primary-foreground font-bold text-sm">{t.name}</p>
                        <p className="text-primary-foreground/60 text-xs">{t.course}</p>
                        <p className="text-primary-foreground/80 text-xs mt-1 italic">"{t.quote}"</p>
                      </div>
                    </div>

                    {/* Top badge */}
                    <div className="absolute top-3 left-3">
                      <div className="glass rounded-full px-3 py-1 text-xs font-semibold text-primary-foreground/90">
                        🎥 Testimonial
                      </div>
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

export default VideoTestimonialsSection;
