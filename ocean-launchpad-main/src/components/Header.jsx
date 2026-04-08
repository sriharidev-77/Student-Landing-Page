import { Phone, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/oa-full-logo.png";

const Header = () => {
  const scrollToRegister = () => {
    document.getElementById("register")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="w-full bg-white/80 backdrop-blur-xl border-b border-white/60 shadow-[0_4px_32px_-8px_hsl(205_85%_45%/0.10)]">
      {/* Animated rainbow-gradient top border */}
      <div
        className="absolute top-0 left-0 right-0 h-[3px]"
        style={{
          background:
            "linear-gradient(90deg, hsl(205,85%,45%) 0%, hsl(230,70%,55%) 35%, hsl(205,100%,60%) 65%, hsl(205,85%,45%) 100%)",
          backgroundSize: "200% 100%",
          animation: "headerGradientShift 4s linear infinite",
        }}
      />

      <div className="container mx-auto flex items-center justify-between py-3 px-4 md:px-8">
        {/* Logo */}
        <div className="relative group cursor-pointer">
          <img
            src={logo}
            alt="Ocean Academy"
            className="h-16 md:h-20 w-auto transition-transform duration-300 group-hover:scale-[1.03]"
          />
          {/* subtle glow behind logo on hover */}
          <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl bg-primary/20 -z-10" />
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-3 md:gap-5">
          {/* Phone chip */}
          <a
            href="tel:04132240580"
            aria-label="Call us"
            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full border border-primary/25 bg-primary/5 hover:bg-primary/10 hover:border-primary/50 transition-all duration-300 group"
          >
            <span className="flex items-center justify-center h-7 w-7 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
              <Phone className="h-3.5 w-3.5 text-primary" />
            </span>
            <div className="flex flex-col leading-none">
              <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
                Call us
              </span>
              <span className="text-sm font-semibold text-foreground">
                0413-2240580
              </span>
            </div>
          </a>

          {/* CTA Button */}
          <Button
            onClick={scrollToRegister}
            size="lg"
            className="relative overflow-hidden font-bold tracking-wide px-6 rounded-full shadow-md hover:shadow-[0_6px_24px_-4px_hsl(205_85%_45%/0.5)] transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 glow-pulse"
          >
            <Sparkles className="h-4 w-4 mr-2 opacity-80" />
            Register Now
            {/* Shine sweep */}
            <span className="pointer-events-none absolute inset-0 translate-x-[-150%] skew-x-[-20deg] bg-white/20 w-1/3 animate-[headerShine_3s_ease-in-out_infinite]" />
          </Button>
        </div>
      </div>

      {/* Keyframes injected inline for the two custom animations */}
      <style>{`
        @keyframes headerGradientShift {
          0%   { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
        @keyframes headerShine {
          0%   { transform: translateX(-150%) skewX(-20deg); }
          60%  { transform: translateX(350%) skewX(-20deg); }
          100% { transform: translateX(350%) skewX(-20deg); }
        }
      `}</style>
    </header>
  );
};

export default Header;
