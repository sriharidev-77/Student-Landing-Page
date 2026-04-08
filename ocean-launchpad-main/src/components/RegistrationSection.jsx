import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Loader2, ShieldCheck, Clock, Users, GraduationCap, Sparkles,
  CheckCircle2, ArrowRight, Star, Zap, User, Phone, Mail, Building2, AlertTriangle, MessageCircle
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

const schema = yup.object({
  fullName: yup.string().trim().required("Full name is required").max(100),
  whatsapp: yup.string().trim().required("WhatsApp number is required").matches(/^[0-9]{10}$/, "Enter a valid 10-digit number"),
  email: yup.string().trim().email("Enter a valid email").required("Email is required").max(255),
  school: yup.string().trim().required("School name is required").max(150),
  stream: yup.string().required("Please select your stream"),
  otherStream: yup.string().when("stream", {
    is: "other",
    then: (schema) => schema.required("Please specify your board/stream").max(100),
    otherwise: (schema) => schema.optional(),
  }),
});

/* ── Why Register panel items ────────────────────────────── */
const benefits = [
  { icon: GraduationCap, title: "3-Month Intensive", desc: "Job-ready skills in just 90 days" },
  { icon: Zap, title: "Hands-On Projects", desc: "Build real-world portfolio projects" },
  { icon: Users, title: "Expert Mentors", desc: "Learn from industry professionals" },
  { icon: Star, title: "Placement Support", desc: "Resume, interview & job assistance" },
];

const trustPoints = [
  "No prior coding experience needed",
  "ISO 9001:2015 certified institution",
  "15+ years of proven results",
  "Flexible morning & evening batches",
];

const RegistrationSection = () => {
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { register, handleSubmit, setValue, watch, formState: { errors }, reset } = useForm({
    resolver: yupResolver(schema),
  });

  const selectedStream = watch("stream");

  const onSubmit = async (data) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setIsSuccess(true);
    toast.success("Registration successful!");
    
    // Premium Confetti Drop (Blue & White palette)
    const premiumColors = [
      "#ffffff", "#bfdbfe", "#3b82f6", "#1e40af"
    ];

    const duration = 3000;
    const end = Date.now() + duration;

    // Fire distinct clusters of true confetti (squares/rectangles) from random spots along the top
    const interval = setInterval(() => {
      if (Date.now() > end) {
        return clearInterval(interval);
      }

      confetti({
        particleCount: 15,           // Distinct cluster
        startVelocity: 6,            // Slight pop
        spread: 360,
        ticks: 250,                  // Last until off screen
        gravity: 0.8,                // Natural falling speed
        origin: { 
          x: Math.random(),          // Random horizontal spot
          y: -0.1                    // Drop from above top edge
        },
        colors: premiumColors,
        shapes: ['square'],          // 'square' rotates and looks like classic confetti
        scalar: 1.2,                 // Normal confetti size
        drift: (Math.random() - 0.5) * 2, // Slight random wind
        disableForReducedMotion: true
      });
    }, 150); // Fire a cluster every 150ms

    console.log("Registration data:", data);
  };

  return (
    <section
      id="register"
      className="py-10 md:py-16 relative overflow-hidden"
      style={{
        background: "radial-gradient(ellipse 80% 60% at 30% 50%, hsl(220,75%,16%) 0%, hsl(235,60%,12%) 60%, hsl(245,55%,10%) 100%)",
      }}
    >
      {/* Ambient orbs */}
      <div className="pointer-events-none absolute -top-40 right-0 w-[500px] h-[500px] rounded-full bg-primary/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-20 w-[400px] h-[400px] rounded-full bg-accent/10 blur-[100px]" />

      {/* Grid texture */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg,rgba(255,255,255,0.5) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-semibold uppercase tracking-widest mb-5">
            <Sparkles className="h-3.5 w-3.5" /> Limited Seats
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
            Secure Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-primary to-sky-400">Admission</span>
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto">
            Join the next batch and kickstart your IT career. No prior experience needed.
          </p>
        </motion.div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start max-w-6xl mx-auto">

          {/* ── Left: Benefits panel ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Benefit cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {benefits.map((b, i) => (
                <motion.div
                  key={b.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                  className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-5 group hover:border-primary/40 hover:bg-white/[0.08] transition-all duration-300"
                >
                  <div className="h-10 w-10 rounded-xl bg-primary/15 flex items-center justify-center mb-3 group-hover:bg-primary/25 transition-colors duration-300">
                    <b.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="text-white font-bold text-sm mb-1">{b.title}</h3>
                  <p className="text-white/50 text-xs leading-relaxed">{b.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* Trust checklist */}
            <div className="space-y-3">
              {trustPoints.map((t, i) => (
                <motion.div
                  key={t}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.06 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span className="text-white/70 text-sm">{t}</span>
                </motion.div>
              ))}
            </div>

            {/* Urgency bar */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-3 rounded-xl border border-amber-500/25 bg-amber-500/10 px-4 py-3"
            >
              <Clock className="h-5 w-5 text-amber-400 shrink-0" />
              <p className="text-sm text-amber-200/90 font-medium">
                Next batch starts soon — <span className="text-amber-300 font-bold">only limited seats left!</span>
              </p>
            </motion.div>
          </motion.div>

          {/* ── Right: Registration form ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="rounded-3xl border border-white/15 bg-white/[0.06] backdrop-blur-xl p-6 md:p-8 relative overflow-hidden">
              {/* Corner glow */}
              <div className="pointer-events-none absolute -top-20 -right-20 w-40 h-40 rounded-full bg-primary/25 blur-3xl" />

              <div className="relative z-10">
                {/* Form header badge */}
                <div className="flex items-center gap-2 mb-6">
                  <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs text-emerald-400 font-semibold uppercase tracking-wider">
                    Registration Open
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  {isSuccess ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9, rotateX: 20 }}
                      animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                      className="py-12 flex flex-col items-center justify-center text-center space-y-4"
                    >
                      <div className="relative">
                        <div className="absolute inset-0 bg-emerald-500/30 rounded-full blur-xl animate-pulse" />
                        <div className="h-20 w-20 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center relative z-10 shadow-xl border-4 border-emerald-950">
                          <CheckCircle2 className="h-10 w-10 text-white" />
                        </div>
                      </div>
                      <h3 className="text-2xl font-black text-white mt-4">Seat Reserved!</h3>
                      <p className="text-white/70 max-w-xs mx-auto">
                        Your registration was successful. Join our community to get instant updates!
                      </p>
                      
                      <a href="#" target="_blank" rel="noreferrer" className="w-full px-4 pt-2 block">
                        <Button className="w-full h-12 bg-[#25D366] hover:bg-[#25D366]/90 text-white font-bold rounded-xl shadow-[0_0_25px_rgba(37,211,102,0.25)] hover:shadow-[0_0_35px_rgba(37,211,102,0.4)] transition-all">
                          <MessageCircle className="h-5 w-5 mr-2 fill-white" />
                          Join WhatsApp Community
                        </Button>
                      </a>

                      <Button
                        variant="ghost"
                        onClick={() => { reset(); setIsSuccess(false); }}
                        className="mt-4 text-white/50 hover:text-white hover:bg-white/10"
                      >
                        Register another student
                      </Button>
                    </motion.div>
                  ) : (
                    <motion.form 
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      onSubmit={handleSubmit(onSubmit)} 
                      className="space-y-5 relative"
                    >
                      {/* Full Name */}
                      <div className="relative group">
                        <Label className="text-white/80 text-xs font-semibold uppercase tracking-wider mb-2 block ml-1 text-left">Full Name</Label>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40 group-focus-within:text-primary transition-colors" />
                          <Input
                            {...register("fullName")}
                            placeholder="Enter your full name"
                            className="h-14 pl-12 bg-white/[0.04] border-white/10 text-white placeholder:text-white/30 rounded-xl focus:border-primary/50 focus:bg-white/[0.08] focus:ring-4 focus:ring-primary/10 transition-all duration-300"
                          />
                        </div>
                        <AnimatePresence>
                          {errors.fullName && (
                            <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-red-400 text-xs mt-1.5 flex items-center gap-1.5 ml-1 absolute"><AlertTriangle className="h-3.5 w-3.5" />{errors.fullName.message}</motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* WhatsApp + Email row */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-3">
                        <div className="relative group">
                          <Label className="text-white/80 text-xs font-semibold uppercase tracking-wider mb-2 block ml-1 text-left">WhatsApp Number</Label>
                          <div className="relative">
                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40 group-focus-within:text-primary transition-colors" />
                            <Input
                              {...register("whatsapp")}
                              placeholder="9876543210"
                              className="h-14 pl-12 bg-white/[0.04] border-white/10 text-white placeholder:text-white/30 rounded-xl focus:border-primary/50 focus:bg-white/[0.08] focus:ring-4 focus:ring-primary/10 transition-all duration-300"
                            />
                          </div>
                          {errors.whatsapp && <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1.5 ml-1 absolute"><AlertTriangle className="h-3.5 w-3.5" />{errors.whatsapp.message}</p>}
                        </div>
                        <div className="relative group">
                          <Label className="text-white/80 text-xs font-semibold uppercase tracking-wider mb-2 block ml-1 text-left">Email Address</Label>
                          <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40 group-focus-within:text-primary transition-colors" />
                            <Input
                              {...register("email")}
                              type="email"
                              placeholder="you@email.com"
                              className="h-14 pl-12 bg-white/[0.04] border-white/10 text-white placeholder:text-white/30 rounded-xl focus:border-primary/50 focus:bg-white/[0.08] focus:ring-4 focus:ring-primary/10 transition-all duration-300"
                            />
                          </div>
                          {errors.email && <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1.5 ml-1 absolute"><AlertTriangle className="h-3.5 w-3.5" />{errors.email.message}</p>}
                        </div>
                      </div>

                      {/* School + Stream row */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-3">
                        <div className="relative group">
                          <Label className="text-white/80 text-xs font-semibold uppercase tracking-wider mb-2 block ml-1 text-left">School Name</Label>
                          <div className="relative">
                            <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40 group-focus-within:text-primary transition-colors" />
                            <Input
                              {...register("school")}
                              placeholder="Your school name"
                              className="h-14 pl-12 bg-white/[0.04] border-white/10 text-white placeholder:text-white/30 rounded-xl focus:border-primary/50 focus:bg-white/[0.08] focus:ring-4 focus:ring-primary/10 transition-all duration-300"
                            />
                          </div>
                          {errors.school && <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1.5 ml-1 absolute"><AlertTriangle className="h-3.5 w-3.5" />{errors.school.message}</p>}
                        </div>
                        <div className="relative group">
                          <Label className="text-white/80 text-xs font-semibold uppercase tracking-wider mb-2 block ml-1 text-left">+2 Stream</Label>
                          <div className="relative">
                            <GraduationCap className="absolute left-4 top-[28px] h-5 w-5 text-white/40 z-10 peer-focus:text-primary transition-colors pointer-events-none" />
                            <Select onValueChange={(v) => setValue("stream", v, { shouldValidate: true })}>
                              <SelectTrigger className="h-14 pl-12 bg-white/[0.04] border-white/10 text-white rounded-xl focus:border-primary/50 focus:bg-white/[0.08] focus:ring-4 focus:ring-primary/10 transition-all duration-300 [&>span[data-placeholder]]:text-white/40 [&>span:not([data-placeholder])]:text-white relative peer">
                                <SelectValue placeholder="Select stream" />
                              </SelectTrigger>
                              <SelectContent className="bg-slate-900 border-white/10 text-white">
                                <SelectItem value="science">Science</SelectItem>
                                <SelectItem value="commerce">Commerce</SelectItem>
                                <SelectItem value="vocational">Vocational</SelectItem>
                                <SelectItem value="other">Other Options / Board</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          {errors.stream && <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1.5 ml-1"><AlertTriangle className="h-3.5 w-3.5" />{errors.stream.message}</p>}
                          
                          {/* Conditional Other Input */}
                          <AnimatePresence>
                            {selectedStream === "other" && (
                              <motion.div
                                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                                animate={{ opacity: 1, height: "auto", marginTop: 12 }}
                                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                                className="overflow-hidden"
                              >
                                <Input
                                  {...register("otherStream")}
                                  placeholder="E.g., CBSE Science, Diploma..."
                                  className="h-12 bg-white/[0.04] border-white/10 text-white placeholder:text-white/30 rounded-xl focus:border-primary/50 focus:bg-white/[0.08] focus:ring-4 focus:ring-primary/10 transition-all duration-300"
                                />
                                {errors.otherStream && <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1.5 ml-1"><AlertTriangle className="h-3.5 w-3.5" />{errors.otherStream.message}</p>}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>

                      {/* Submit */}
                      <div className="pt-4">
                        <Button
                          type="submit"
                          size="lg"
                          disabled={loading}
                          className="w-full h-14 text-base font-bold rounded-xl glow-pulse group relative overflow-hidden transition-all duration-300 shadow-[0_0_40px_rgba(37,99,235,0.2)] hover:shadow-[0_0_60px_rgba(37,99,235,0.4)]"
                        >
                          <span className="relative z-10 flex items-center justify-center gap-2">
                            {loading ? (
                              <><Loader2 className="h-5 w-5 animate-spin" /> Processing Request...</>
                            ) : (
                              <>
                                <ShieldCheck className="h-5 w-5" />
                                Secure My Admission
                                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                              </>
                            )}
                          </span>
                          <span className="pointer-events-none absolute inset-0 translate-x-[-150%] skew-x-[-20deg] bg-white/15 w-1/3 animate-[btnShine_3.5s_ease-in-out_infinite]" />
                        </Button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>

                {/* Trust footer */}
                <div className="flex items-center justify-center gap-4 mt-5 pt-5 border-t border-white/10">
                  <div className="flex items-center gap-1.5 text-white/40 text-xs">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>Secure form</span>
                  </div>
                  <div className="h-3 w-px bg-white/15" />
                  <div className="flex items-center gap-1.5 text-white/40 text-xs">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Instant confirmation</span>
                  </div>
                  <div className="h-3 w-px bg-white/15" />
                  <div className="flex items-center gap-1.5 text-white/40 text-xs">
                    <Clock className="h-3.5 w-3.5" />
                    <span>Quick process</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Button shimmer keyframes */}
      <style>{`
        @keyframes btnShine {
          0%   { transform: translateX(-150%) skewX(-20deg); }
          55%  { transform: translateX(350%) skewX(-20deg); }
          100% { transform: translateX(350%) skewX(-20deg); }
        }
      `}</style>
    </section>
  );
};

export default RegistrationSection;
