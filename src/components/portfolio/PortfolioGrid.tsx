import { Search } from 'lucide-react';
import { ScrollReveal } from '../ui/ScrollReveal';

interface PortfolioItem {
  src: string;
  title: string;
}

interface PortfolioGridProps {
  title: string;
  items: readonly PortfolioItem[];
}

export function PortfolioGrid({ title, items }: PortfolioGridProps) {
  return (
    <div className="mb-10">
      <h2 className="mb-5 text-lg font-bold text-adora-red">{title}</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, i) => (
          <ScrollReveal key={item.src} delay={i * 0.05}>
            <div className="group relative cursor-pointer overflow-hidden border-[3px] border-white shadow-md">
              <img
                src={item.src}
                alt={item.title}
                className="h-40 w-full object-cover transition-transform duration-500 group-hover:scale-108"
                width={400}
                height={160}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-adora-red/80 opacity-0 transition-opacity group-hover:opacity-100">
                <Search size={20} className="mb-2 scale-0 text-white transition-transform group-hover:scale-100" />
                <h4 className="translate-y-2 text-sm text-white transition-transform group-hover:translate-y-0">
                  {item.title}
                </h4>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}
