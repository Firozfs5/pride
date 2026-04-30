import { motion } from 'framer-motion';
import CountUp from '../../components/ui/CountUp';

const stats = [
  { value: 25000, suffix: '+', label: 'Students', icon: '🎓' },
  { value: 500, suffix: '+', label: 'Faculty', icon: '👨‍🏫' },
  { value: 95, suffix: '%', label: 'Placement', icon: '💼' },
  { value: 50, suffix: '+', label: 'Years', icon: '🏛️' },
];

export default function StatsBar() {
  return (
    <section className="relative -mt-12 sm:-mt-16 z-20 px-4 sm:px-6" aria-label="Key statistics">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-5xl mx-auto bg-primary dark:bg-gray-900 rounded-2xl shadow-2xl border border-primary-light/20 dark:border-gray-700/30"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-5 sm:p-6 md:p-8 text-center"
            >
              <div className="text-xl sm:text-2xl mb-2" aria-hidden="true">{stat.icon}</div>
              <div className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-white">
                <CountUp end={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-xs sm:text-sm text-white/70 mt-1 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
