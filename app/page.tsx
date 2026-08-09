import { HeroSection } from '@/features/home/HeroSection';
import { AboutSection } from '@/features/home/AboutSection';
import { WhyChooseUsSection } from '@/features/home/WhyChooseUsSection';
import { PracticeAreasSection } from '@/features/home/PracticeAreasSection';
import { AttorneysSection } from '@/features/home/AttorneysSection';
import { CaseStudiesSection } from '@/features/home/CaseStudiesSection';
import { TestimonialsSection } from '@/features/home/TestimonialsSection';
import { ProcessSection } from '@/features/home/ProcessSection';
import { FAQSection } from '@/features/home/FAQSection';
import { BlogPreviewSection } from '@/features/home/BlogPreviewSection';
import { ContactSection } from '@/features/home/ContactSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <WhyChooseUsSection />
      <PracticeAreasSection />
      <AttorneysSection />
      <CaseStudiesSection />
      <TestimonialsSection />
      <ProcessSection />
      <FAQSection />
      <BlogPreviewSection />
      <ContactSection />
    </>
  );
}
