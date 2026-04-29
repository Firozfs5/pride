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
    <section className="relative -mt-16 z-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-5xl mx-auto backdrop-blur-md bg-white/10 dark:bg-gray-900/30 border border-white/20 dark:border-gray-700/30 rounded-2xl shadow-2xl"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 md:p-8 text-center"
            >
              <div className="text-2xl mb-2">{stat.icon}</div>
              <div className="font-serif text-3xl md:text-4xl font-bold text-white dark:text-white">
                <CountUp end={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-sm text-white/70 dark:text-gray-400 mt-1 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
