import { CTABanner } from '../components/home/CTABanner';
import { FeatureGrid } from '../components/home/FeatureGrid';
import { HeroSlider } from '../components/home/HeroSlider';
import { ShowcaseGrid } from '../components/home/ShowcaseGrid';
import { StatsSection } from '../components/home/StatsSection';
import { Testimonials } from '../components/home/Testimonials';
import { Navigation } from '../components/layout/Navigation';

export function HomePage() {
  return (
    <>
      <HeroSlider />
      <Navigation />
      <FeatureGrid />
      <ShowcaseGrid />
      <StatsSection />
      <Testimonials />
      <CTABanner />
    </>
  );
}
