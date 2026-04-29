import { useState, useEffect, useRef } from 'react';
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

  const handleDotClick = (index) => setCurrent(index);

  return (
    <section className="section-wrapper">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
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
        <div className="relative overflow-hidden rounded-2xl">
          {testimonialsData.map((t, i) => (
            <motion.div
              key={t.id}
              initial={false}
              animate={{
                opacity: i === current ? 1 : 0,
                x: i === current ? 0 : i > current ? 100 : -100,
                position: i === current ? 'relative' : 'absolute',
              }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="w-full top-0 left-0"
            >
              <div className="bg-gradient-to-br from-primary/5 to-secondary/5 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-8 md:p-12">
                <div className="text-5xl text-secondary/30 font-serif mb-4">&ldquo;</div>
                <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-8 italic">
                  {t.quote}
                </p>
                <div className="flex items-center gap-4">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-secondary"
                    width={56}
                    height={56}
                    loading="lazy"
                  />
                  <div>
                    <div className="font-semibold text-primary dark:text-white">{t.name}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">{t.currentRole}</div>
                    <div className="text-xs text-secondary">{t.course} • {t.batch}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonialsData.map((_, i) => (
            <button
              key={i}
              onClick={() => handleDotClick(i)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                i === current ? 'bg-secondary w-8' : 'bg-gray-300 dark:bg-gray-700'
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
