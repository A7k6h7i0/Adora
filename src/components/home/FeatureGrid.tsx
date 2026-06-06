import { FEATURES } from '../../lib/data';
import { ScrollReveal } from '../ui/ScrollReveal';

export function FeatureGrid() {
  return (
    <section className="bg-white py-12 md:py-16">
      <div className="mx-auto max-w-[1140px] px-5">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <ScrollReveal key={feature.title} delay={i * 0.08}>
                <div className="group py-2 transition-transform hover:-translate-y-1">
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-base font-bold text-adora-red">{feature.title}</h3>
                    <span className="text-adora-muted transition-all group-hover:scale-110 group-hover:text-adora-red">
                      <Icon size={22} />
                    </span>
                  </div>
                  <p className="text-[13px] leading-relaxed text-adora-muted">{feature.description}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
