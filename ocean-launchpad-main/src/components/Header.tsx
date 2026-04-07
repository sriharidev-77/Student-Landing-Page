import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/oa-full-logo.png";

const Header = () => {
  const scrollToRegister = () => {
    document.getElementById("register")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="w-full bg-card border-b border-border">
      <div className="container mx-auto flex items-center justify-between py-4 px-4 md:px-8">
        <img src={logo} alt="Ocean Academy" className="h-12 md:h-16 w-auto" />
        <div className="flex items-center gap-4 md:gap-6">
          <a
            href="tel:04132240580"
            className="hidden sm:flex items-center gap-2 text-foreground font-medium text-sm md:text-base"
          >
            <Phone className="h-4 w-4 text-primary" />
            0413-2240580
          </a>
          <Button onClick={scrollToRegister} size="lg" className="glow-pulse font-semibold">
            Register Now
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
