import { PortfolioGrid } from '../components/portfolio/PortfolioGrid';
import { Navigation } from '../components/layout/Navigation';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { IMAGES } from '../lib/data';

export function PortfolioPage() {
  return (
    <>
      <Navigation />
      <Breadcrumb items={[{ label: 'Home', path: '/' }, { label: 'Four column portfolio' }]} />
      <section className="bg-adora-light py-9 pb-16">
        <div className="mx-auto max-w-[1140px] px-5">
          <h1 className="mb-4 text-[28px] font-bold text-adora-red">Four column portfolio</h1>
          <p className="mb-8 max-w-2xl leading-relaxed text-adora-muted">
            Showcase your best work with our flexible portfolio layouts. Each project is presented
            with stunning imagery and smooth hover effects to captivate your audience.
          </p>
          <PortfolioGrid title="Photography" items={IMAGES.portfolioPhoto} />
          <PortfolioGrid title="Architecture" items={IMAGES.portfolioArch} />
        </div>
      </section>
    </>
  );
}
