import { Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { IMAGES } from '../../lib/data';
import { ScrollReveal } from '../ui/ScrollReveal';

const labels = [
  'Mountain Sunset',
  'Forest Light',
  'Sunlit Path',
  'Misty Valley',
  'Serene Lake',
  'Golden Bridge',
  'Alpine Peaks',
  'Rolling Hills',
];

export function ShowcaseGrid() {
  return (
    <section className="bg-adora-light py-14 md:py-16">
      <div className="mx-auto max-w-[1140px] px-5">
        <ScrollReveal className="mb-10 text-center">
          <h2 className="text-2xl font-bold text-adora-red">Recent Work</h2>
          <p className="mt-2 text-sm text-adora-muted">
            Explore our latest projects and creative portfolio pieces
          </p>
        </ScrollReveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {IMAGES.showcase.map((src, i) => (
            <ScrollReveal key={src} delay={i * 0.06} direction="scale">
              <motion.div
                className="group relative cursor-pointer overflow-hidden rounded shadow-md"
                whileHover={{ y: -4 }}
              >
                <img
                  src={src}
                  alt={labels[i]}
                  className="h-[200px] w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  width={400}
                  height={200}
                />
                <div className="absolute inset-0 flex items-center justify-center bg-adora-red/85 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Search size={28} className="scale-0 text-white transition-transform duration-300 group-hover:scale-100" />
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
