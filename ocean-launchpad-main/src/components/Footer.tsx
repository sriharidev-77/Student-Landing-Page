import { MapPin, Phone, Globe } from "lucide-react";
import logo from "@/assets/oa-full-logo.png";

const Footer = () => (
  <footer className="bg-foreground py-14">
    <div className="container mx-auto px-4 md:px-8">
      <div className="flex flex-col items-center text-center gap-6">
        <img src={logo} alt="Ocean Academy" className="h-14 md:h-20 w-auto brightness-0 invert" />

        <div className="flex flex-col sm:flex-row gap-6 text-primary-foreground/70 text-sm">
          <span className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0" /> No. 10, 45 Feet Road, Saram, Pondicherry
          </span>
          <span className="flex items-center gap-2">
            <Phone className="h-4 w-4 shrink-0" /> 0413-2240580 / +91 93423 64952
          </span>
          <a href="https://www.oceanacademy.in" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary-foreground transition-colors">
            <Globe className="h-4 w-4 shrink-0" /> www.oceanacademy.in
          </a>
        </div>

        <p className="text-primary-foreground/40 text-xs">
          © {new Date().getFullYear()} Ocean Academy. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
