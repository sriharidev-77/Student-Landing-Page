import { motion } from "framer-motion";
import { Play, ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react";
import { useState, useCallback, useRef, useEffect } from "react";

// Import local videos
import video1 from "@/assets/video/testimonial-1.mp4";
import video2 from "@/assets/video/testimonial-2.mp4";
import video3 from "@/assets/video/testimonial-3.mp4";
import video4 from "@/assets/video/testimonial-4.mp4";
import video5 from "@/assets/video/testimonial-5.mp4";

const testimonials = [
  { id: "t1", name: "Sneha R.",   course: "Bridge Course '24", quote: "From zero coding to building my own projects!",        color: "from-blue-600 to-indigo-700", video: video1 },
  { id: "t2", name: "Vikram K.", course: "Bridge Course '24", quote: "The best 3 months of my life. Changed my career path!", color: "from-violet-600 to-purple-700", video: video2 },
  { id: "t3", name: "Anitha S.", course: "Bridge Course '23", quote: "AI tools training gave me an incredible edge.",          color: "from-cyan-600 to-blue-700",    video: video3 },
  { id: "t4", name: "Ravi M.",   course: "Bridge Course '24", quote: "Mentors are amazing. Truly beginner-friendly!",          color: "from-teal-600 to-emerald-700", video: video4 },
  { id: "t5", name: "Deepa L.", course: "Bridge Course '23", quote: "I started with fear and left with confidence.",          color: "from-rose-600 to-pink-700",    video: video5 },
];

const N = testimonials.length;

function circularOffset(i, activeIndex) {
  let offset = ((i - activeIndex) % N + N) % N;
  if (offset > N / 2) offset -= N;
  return offset;
}

const VideoCard = ({ t, isActive, isVisible }) => {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Synchronize muted state with video element property
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  // Handle focus changes (Reset to start and Pause)
  useEffect(() => {
    if (!videoRef.current) return;
    
    // If card moves away or becomes hidden, pause and reset
    if (!isActive || !isVisible) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
      setIsPlaying(false);
    }
    
    // If it becomes active again (coming back), ensure it's at start and paused
    if (isActive) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
      setIsPlaying(false);
    }
  }, [isActive, isVisible]);

  const toggleMute = (e) => {
    e.stopPropagation();
    setIsMuted(prev => !prev);
  };

  const togglePlay = (e) => {
    e.stopPropagation();
    if (!videoRef.current || !isActive) return;

    if (videoRef.current.paused) {
      videoRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(err => {
        console.warn("Manual playback failed:", err);
      });
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div
      onClick={togglePlay}
      className={`relative aspect-[9/16] rounded-3xl overflow-hidden bg-gradient-to-br ${t.color} cursor-pointer shadow-xl mx-auto w-full max-w-[90%] md:max-w-[85%] transition-all duration-300 ${isActive ? "ring-2 ring-primary/40 ring-offset-4 ring-offset-background" : ""}`}
    >
      <video
        ref={videoRef}
        src={t.video}
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
        style={{ opacity: isActive ? 1 : 0.6 }}
      />

      {/* White-wash overlay on inactive cards */}
      <div
        className="absolute inset-0 bg-white/20 transition-opacity duration-300 pointer-events-none"
        style={{ opacity: isActive ? 0 : 1 }}
      />

      {/* Mute toggle — visible only on active card */}
      {isActive && (
        <button
          onClick={toggleMute}
          className="absolute top-4 right-4 z-30 h-10 w-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/60 transition-colors"
        >
          {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
        </button>
      )}

      {/* Play/Pause toggle overlay */}
      <div className="absolute inset-0 flex items-center justify-center z-20 transition-opacity duration-300 pointer-events-none"
        style={{ opacity: isPlaying && isActive ? 0 : 1 }}
      >
        <div className="h-16 w-16 rounded-full bg-[#ec4899] flex items-center justify-center shadow-lg transform active:scale-95 transition-transform">
          <Play className={`h-7 w-7 text-white fill-white ml-1 ${isPlaying ? "hidden" : "block"}`} />
          <div className={`flex gap-1.5 ${isPlaying ? "block" : "hidden"}`}>
            <div className="h-6 w-1.5 bg-white rounded-full" />
            <div className="h-6 w-1.5 bg-white rounded-full" />
          </div>
        </div>
      </div>

      {/* Name + quote — visible only on the active card */}
      <div
        className="absolute bottom-0 left-0 right-0 p-6 pt-12 text-center transition-opacity duration-300 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-20"
        style={{ opacity: isActive ? 1 : 0, pointerEvents: "none" }}
      >
        <h3 className="text-white font-bold text-lg mb-1">{t.name}</h3>
        <p className="text-white/90 text-sm italic">"{t.quote}"</p>
      </div>
    </div>
  );
};

const VideoTestimonialsSection = () => {
  const [activeIndex, setActiveIndex] = useState(2);

  const handleNext = useCallback(() => setActiveIndex((p) => (p + 1) % N), []);
  const handlePrev = useCallback(() => setActiveIndex((p) => (p - 1 + N) % N), []);

  return (
    <section className="py-10 md:py-16 bg-background overflow-hidden relative">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-24 md:w-56 z-40 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-24 md:w-56 z-40 bg-gradient-to-l from-background to-transparent" />

      <div className="container mx-auto px-4 md:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-black text-foreground tracking-tight">
            Hear From Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-primary to-sky-400">Students</span>
          </h2>
        </motion.div>

        <div className="relative max-w-5xl mx-auto flex items-center justify-center">
          <button
            type="button"
            onClick={handlePrev}
            className="flex absolute left-2 md:-left-4 lg:-left-12 z-50 h-10 w-10 md:h-14 md:w-14 rounded-full md:rounded-2xl bg-card/60 md:bg-card backdrop-blur border border-border items-center justify-center hover:bg-muted transition-colors shadow-sm"
          >
            <ChevronLeft className="h-5 w-5 md:h-6 md:w-6 text-foreground/70" />
          </button>

          <motion.div 
            className="relative w-full h-[520px] sm:h-[560px] md:h-[600px] lg:h-[640px]"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.05}
            onDragEnd={(e, { offset, velocity }) => {
              if (offset.x < -30 || velocity.x < -200) handleNext();
              else if (offset.x > 30 || velocity.x > 200) handlePrev();
            }}
          >
            {testimonials.map((t, i) => {
              const offset    = circularOffset(i, activeIndex);
              const absOffset = Math.abs(offset);
              const isActive  = offset === 0;
              const isVisible = absOffset <= 2;

              const scale   = isActive ? 1.12 : absOffset === 1 ? 0.85 : 0.75;
              const opacity = isActive ? 1    : absOffset === 1 ? 0.60 : 0;
              const zIndex  = isActive ? 20   : absOffset === 1 ? 10   : 1;
              const xPct    = offset * 97 - 50;

              return (
                <motion.div
                  key={t.id}
                  animate={{
                    x:       `${xPct}%`,
                    scale,
                    opacity: isVisible ? opacity : 0,
                  }}
                  transition={{
                    type:      "spring",
                    stiffness: 300,
                    damping:   30,
                    mass:      0.8,
                  }}
                  className="absolute top-6 md:top-10 left-1/2 w-[70%] sm:w-[45%] md:w-[35%] lg:w-[28%]"
                  style={{ zIndex }}
                  onClick={() => setActiveIndex(i)}
                >
                  <VideoCard t={t} isActive={isActive} isVisible={isVisible} />
                </motion.div>
              );
            })}
          </motion.div>

          <button
            type="button"
            onClick={handleNext}
            className="flex absolute right-2 md:-right-4 lg:-right-12 z-50 h-10 w-10 md:h-14 md:w-14 rounded-full md:rounded-2xl bg-card/60 md:bg-card backdrop-blur border border-border items-center justify-center hover:bg-muted transition-colors shadow-sm"
          >
            <ChevronRight className="h-5 w-5 md:h-6 md:w-6 text-foreground/70" />
          </button>
        </div>

        <div className="flex justify-center items-center gap-2 mt-8">
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveIndex(i)}
              className={`h-2 rounded-full transition-all duration-500 ${
                i === activeIndex ? "w-8 bg-foreground" : "w-2 bg-muted-foreground/30"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoTestimonialsSection;
