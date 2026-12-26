import type { Metadata } from 'next';
import StructuredData from '@/components/home/StructuredData';
import HeroSection from '@/components/home/HeroSection';
import AnchorNav from '@/components/home/AnchorNav';
import StructureSection from '@/components/home/StructureSection';
import ServiceSection from '@/components/home/ServiceSection';
import DesignSection from '@/components/home/DesignSection';
import FunctionSection from '@/components/home/FunctionSection';
import EzyhubSection from '@/components/home/EzyhubSection';
import ShoppingSection from '@/components/home/ShoppingSection';
import ExpansionSection from '@/components/home/ExpansionSection';
import SellerSection from '@/components/home/SellerSection';
import SalesSection from '@/components/home/SalesSection';
import CalculateSection from '@/components/home/CalculateSection';
import AppSection from '@/components/home/AppSection';
import RelocationSection from '@/components/home/RelocationSection';
import PlugSection from '@/components/home/PlugSection';
import FaqSection from '@/components/home/FaqSection';
import FootBannerSection from '@/components/home/FootBannerSection';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  verification: {
    other: {
      // Removing this drops the site from Naver Search Advisor.
      'naver-site-verification': '9f61659797e983d9a1d04289de67f604533f587e',
    },
  },
};

export default function HomePage() {
  return (
    <>
      <StructuredData />
      <HeroSection />
      <AnchorNav />
      <StructureSection />
      <ServiceSection />
      <DesignSection />
      <FunctionSection />
      <EzyhubSection />
      <ShoppingSection />
      <ExpansionSection />
      <SellerSection />
      <SalesSection />
      <CalculateSection />
      <AppSection />
      <RelocationSection />
      <PlugSection />
      <FaqSection />
      <FootBannerSection />
    </>
  );
}
