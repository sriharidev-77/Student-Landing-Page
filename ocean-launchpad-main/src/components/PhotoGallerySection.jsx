import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback } from "react";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";

const photos = [
  { src: gallery1, caption: "State-of-the-art Computer Lab" },
  { src: gallery2, caption: "Certification Day Celebrations" },
  { src: gallery3, caption: "Interactive Coding Sessions" },
  { src: gallery4, caption: "Our Modern Campus" },
  { src: gallery5, caption: "Collaborative Project Work" },
];

const PhotoGallerySection = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start", dragFree: true },
    [Autoplay({ delay: 3000, stopOnInteraction: true })]
  );

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onMouseEnter = useCallback(() => {
    if (emblaApi) emblaApi.plugins().autoplay.stop();
  }, [emblaApi]);

  const onMouseLeave = useCallback(() => {
    if (emblaApi) emblaApi.plugins().autoplay.play();
  }, [emblaApi]);

  return (
    <section className="py-10 md:py-16 bg-card overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-black text-foreground mb-4 tracking-tight">
            Life at Ocean <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-primary to-sky-400">Academy</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">Experience our vibrant learning environment</p>
        </motion.div>

        <div className="relative">
          <div 
            className="overflow-hidden" 
            ref={emblaRef}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
          >
            <div className="flex -ml-5">
              {photos.map((p, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex-[0_0_85%] sm:flex-[0_0_50%] lg:flex-[0_0_35%] min-w-0 pl-5"
                >
                  <div className="relative rounded-2xl overflow-hidden group cursor-grab active:cursor-grabbing">
                    <img
                      src={p.src}
                      alt={p.caption}
                      loading="lazy"
                      width={800}
                      height={600}
                      className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <p className="text-primary-foreground font-semibold text-sm">{p.caption}</p>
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

export default PhotoGallerySection;
