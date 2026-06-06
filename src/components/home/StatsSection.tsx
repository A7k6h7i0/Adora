import { STATS } from '../../lib/data';
import { Counter } from '../ui/Counter';
import { ScrollReveal } from '../ui/ScrollReveal';

export function StatsSection() {
  return (
    <section className="bg-gradient-to-b from-[#2d2d2d] to-adora-dark py-12">
      <div className="mx-auto max-w-[1140px] px-5">
        <div className="grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.1}>
              <Counter
                value={stat.value}
                suffix={stat.suffix}
                className="text-4xl font-bold text-adora-red"
              />
              <p className="mt-1 text-[13px] uppercase tracking-wider text-gray-400">{stat.label}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
