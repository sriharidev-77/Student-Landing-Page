import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import CurriculumSection from "@/components/CurriculumSection";
import AIToolsSection from "@/components/AIToolsSection";
import BonusSection from "@/components/BonusSection";
import VideoTestimonialsSection from "@/components/VideoTestimonialsSection";
import PhotoGallerySection from "@/components/PhotoGallerySection";
import ReviewsSection from "@/components/ReviewsSection";
import RegistrationSection from "@/components/RegistrationSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import StickyBar from "@/components/StickyBar";

const Index = () => (
  <div className="min-h-screen">
    <Header />
    <HeroSection />
    <AboutSection />
    <CurriculumSection />
    <AIToolsSection />
    <BonusSection />
    <VideoTestimonialsSection />
    <PhotoGallerySection />
    <ReviewsSection />
    <RegistrationSection />
    <FAQSection />
    <Footer />
    <StickyBar />
  </div>
);

export default Index;
