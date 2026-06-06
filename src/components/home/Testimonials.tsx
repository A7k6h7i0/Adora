import { TESTIMONIALS } from '../../lib/data';
import { ScrollReveal } from '../ui/ScrollReveal';

export function Testimonials() {
  return (
    <section className="bg-white py-14 md:py-16">
      <div className="mx-auto max-w-[1140px] px-5">
        <ScrollReveal className="mb-10 text-center">
          <h2 className="text-2xl font-bold text-adora-red">What Our Clients Say</h2>
          <p className="mt-2 text-sm text-adora-muted">Trusted by businesses worldwide</p>
        </ScrollReveal>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <ScrollReveal key={t.name} delay={i * 0.1}>
              <div className="relative rounded bg-adora-light p-8">
                <span className="absolute left-5 top-3 text-6xl leading-none text-adora-red/30">&ldquo;</span>
                <p className="mb-5 pt-5 text-sm italic leading-relaxed text-adora-muted">{t.quote}</p>
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="h-12 w-12 rounded-full border-2 border-adora-red object-cover"
                    width={50}
                    height={50}
                  />
                  <div>
                    <h4 className="text-sm font-bold text-gray-800">{t.name}</h4>
                    <span className="text-xs text-gray-400">{t.role}</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
