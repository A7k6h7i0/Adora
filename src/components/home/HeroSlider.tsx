import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { SLIDES } from '../../lib/data';

function SlideTitle({ parts }: { parts: readonly string[] }) {
  const boldIndices = new Set([1, 3]);
  return (
    <h2 className="text-3xl font-normal leading-snug text-white md:text-4xl">
      {parts.map((part, i) =>
        boldIndices.has(i) ? (
          <strong key={i} className="font-bold">{part}</strong>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </h2>
  );
}

export function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[current];

  return (
    <section className="relative min-h-[380px] overflow-hidden bg-gradient-to-b from-[#2d2d2d] to-adora-dark">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 70% 50%, rgba(163,31,31,0.08) 0%, transparent 60%)',
        }}
      />

      <div className="relative mx-auto min-h-[380px] max-w-[1140px] px-5 pb-16 pt-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center gap-10 md:flex-row md:justify-between"
          >
            <div className="max-w-[500px] flex-1 text-center md:text-left">
              <SlideTitle parts={slide.title} />
              <p className="mt-4 text-[15px] leading-relaxed text-gray-300">{slide.description}</p>
            </div>
            <motion.div
              className="max-w-[480px] flex-1"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                className="w-full rounded-lg shadow-2xl shadow-black/40"
                width={600}
                height={400}
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>

        <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2 rounded-full bg-black/50 px-3.5 py-2">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setCurrent(i)}
              className={`h-2.5 w-2.5 rounded-full transition-all ${
                i === current ? 'scale-125 bg-white' : 'bg-gray-500 hover:bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
