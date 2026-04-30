import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';

const DEADLINE = new Date('2026-08-31T23:59:59');

function getTimeLeft() {
  const diff = DEADLINE - new Date();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function CTABanner() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  const timeUnits = useMemo(() => [
    { value: timeLeft.days, label: 'Days' },
    { value: timeLeft.hours, label: 'Hours' },
    { value: timeLeft.minutes, label: 'Min' },
    { value: timeLeft.seconds, label: 'Sec' },
  ], [timeLeft]);

  return (
    <section className="relative py-16 sm:py-20 overflow-hidden" aria-label="Admissions countdown">
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary-light to-accent" />
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1920&h=600&fit=crop')" }}
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center"
      >
        <span className="label-tag text-secondary-light">Admissions 2026-27</span>
        <h2 className="font-serif text-2xl sm:text-3xl md:text-5xl font-bold text-white mt-3 mb-4 sm:mb-6">
          Applications Closing Soon
        </h2>
        <p className="text-white/80 mb-8 sm:mb-10 text-base sm:text-lg max-w-xl mx-auto">
          Secure your future at one of India&apos;s most prestigious institutions. Limited seats available.
        </p>

        {/* Countdown */}
        <div className="flex justify-center gap-2 sm:gap-4 mb-8 sm:mb-10" aria-label="Time remaining">
          {timeUnits.map((unit) => (
            <div key={unit.label} className="text-center">
              <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                <span className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-white tabular-nums">
                  {String(unit.value).padStart(2, '0')}
                </span>
              </div>
              <span className="text-[10px] sm:text-xs text-white/60 mt-1.5 sm:mt-2 block">{unit.label}</span>
            </div>
          ))}
        </div>

        <Link to="/admissions">
          <Button size="lg" className="bg-secondary text-primary-dark hover:bg-secondary-light shadow-lg shadow-secondary/25">
            Apply Now — Free Registration
          </Button>
        </Link>
      </motion.div>
    </section>
  );
}
