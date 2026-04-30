import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import testimonialsData from '../../data/testimonials.json';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!isPaused) {
      intervalRef.current = setInterval(() => {
        setCurrent((prev) => (prev + 1) % testimonialsData.length);
      }, 5000);
    }
    return () => clearInterval(intervalRef.current);
  }, [isPaused]);

  const handleDotClick = useCallback((index) => setCurrent(index), []);

  return (
    <section className="section-wrapper" aria-label="Student testimonials">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10 sm:mb-16"
      >
        <span className="label-tag">Student Voices</span>
        <h2 className="section-heading gold-underline mx-auto w-fit mt-2">
          What Our Alumni Say
        </h2>
      </motion.div>

      <div
        className="max-w-3xl mx-auto relative"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Fixed-height container to prevent layout shift */}
        <div className="relative overflow-hidden rounded-2xl">
          {testimonialsData.map((t, i) => (
            <motion.div
              key={t.id}
              initial={false}
              animate={{
                opacity: i === current ? 1 : 0,
                x: i === current ? 0 : i > current ? 100 : -100,
              }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className={i === current ? 'relative' : 'absolute inset-0'}
              aria-hidden={i !== current}
            >
              <div className="bg-gradient-to-br from-primary/5 to-secondary/5 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 sm:p-8 md:p-12">
                <div className="text-4xl sm:text-5xl text-secondary/30 font-serif mb-3 sm:mb-4" aria-hidden="true">&ldquo;</div>
                <p className="text-base sm:text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-6 sm:mb-8 italic">
                  {t.quote}
                </p>
                <div className="flex items-center gap-3 sm:gap-4">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border-2 border-secondary flex-shrink-0"
                    width={56}
                    height={56}
                    loading="lazy"
                  />
                  <div className="min-w-0">
                    <div className="font-semibold text-primary dark:text-white text-sm sm:text-base truncate">{t.name}</div>
                    <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 truncate">{t.currentRole}</div>
                    <div className="text-xs text-secondary truncate">{t.course} • {t.batch}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-6 sm:mt-8" role="tablist" aria-label="Testimonial navigation">
          {testimonialsData.map((_, i) => (
            <button
              key={i}
              onClick={() => handleDotClick(i)}
              role="tab"
              aria-selected={i === current}
              aria-label={`View testimonial ${i + 1}`}
              className={`h-2.5 sm:h-3 rounded-full transition-all duration-300 ${
                i === current ? 'bg-secondary w-6 sm:w-8' : 'bg-gray-300 dark:bg-gray-700 w-2.5 sm:w-3'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
