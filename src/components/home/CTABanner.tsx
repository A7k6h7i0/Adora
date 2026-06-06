import { Link } from 'react-router-dom';
import { IMAGES } from '../../lib/data';
import { ScrollReveal } from '../ui/ScrollReveal';

export function CTABanner() {
  return (
    <section className="relative overflow-hidden bg-adora-red py-14 text-center">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url(${IMAGES.ctaBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="relative mx-auto max-w-[1140px] px-5">
        <ScrollReveal>
          <h2 className="text-3xl text-white">Ready to Get Started?</h2>
          <p className="mx-auto mt-3 max-w-lg text-[15px] text-white/85">
            Join hundreds of businesses already using Adora to showcase their work.
          </p>
          <Link
            to="/contact"
            className="mt-6 inline-block rounded bg-white px-8 py-3 text-sm font-bold text-adora-red transition-all hover:-translate-y-0.5 hover:bg-gray-100 hover:shadow-lg"
          >
            Contact Us Today
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
