import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import WhyNeedCourseSection from "@/components/WhyNeedCourseSection";
import BonusSection from "@/components/BonusSection";
import VideoTestimonialsSection from "@/components/VideoTestimonialsSection";
import HotCoursesSection from "@/components/HotCoursesSection";
import CurriculumSection from "@/components/CurriculumSection";
import AIToolsSection from "@/components/AIToolsSection";
import AboutSection from "@/components/AboutSection";
import PhotoGallerySection from "@/components/PhotoGallerySection";
import ReviewsSection from "@/components/ReviewsSection";
import RegistrationSection from "@/components/RegistrationSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import StickyBar from "@/components/StickyBar";

const Index = () => (
  <div className="min-h-screen pb-20 md:pb-24">
    <Header />
    
    {/* 1. Attention / Hook */}
    <HeroSection />
    
    {/* 2. Problem / Agitation */}
    <WhyNeedCourseSection />
    
    {/* 3. The Core Solution / Advantage */}
    <BonusSection />
    
    {/* 4. High-Impact Social Proof early on */}
    <VideoTestimonialsSection />
    
    {/* 5. The Offer (What you buy/take) */}
    <HotCoursesSection />
    
    {/* 6. The Execution (How we do it) */}
    <CurriculumSection />
    
    {/* 7. Value Add / Bonus */}
    <AIToolsSection />
    
    {/* 8. Trust Building / Authority */}
    <AboutSection />
    
    {/* 9. Lifestyle / Ecosystem Showcasing */}
    <PhotoGallerySection />
    
    {/* 10. Volume Social Proof */}
    <ReviewsSection />
    
    {/* 11. Urgency & Action */}
    <RegistrationSection />
    
    {/* 12. Objection Catching */}
    <FAQSection />
    
    <Footer />
    <StickyBar />
  </div>
);

export default Index;
