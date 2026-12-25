import type { Metadata } from 'next';
import BannerSection from '@/components/ezybrand/BannerSection';
import AboutSection from '@/components/ezybrand/AboutSection';
import ServiceSection from '@/components/ezybrand/ServiceSection';
import FunctionSection from '@/components/ezybrand/FunctionSection';
import ProcessSection from '@/components/ezybrand/ProcessSection';
import ReferenceSection from '@/components/ezybrand/ReferenceSection';
import PlanSection from '@/components/ezybrand/PlanSection';
import PackageSection from '@/components/ezybrand/PackageSection';
import ReviewSection from '@/components/ezybrand/ReviewSection';
import FaqSection from '@/components/ezybrand/FaqSection';
import CtaSection from '@/components/ezybrand/CtaSection';
import FloatingButtons from '@/components/ezybrand/FloatingButtons';
import Footer from '@/components/ezybrand/Footer';
import Navigation from '@/components/ezybrand/Navigation';
import StructuredData from '@/components/ezybrand/StructuredData';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function EzybrandHomePage() {
  return (
    <>
      <StructuredData />
      <Navigation startsOnDark />
      <main>
        <BannerSection />
        <AboutSection />
        <ServiceSection />
        <FunctionSection />
        <ProcessSection />
        <ReferenceSection />
        <PlanSection />
        <PackageSection />
        <ReviewSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}
