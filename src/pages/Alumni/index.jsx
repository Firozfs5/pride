import { motion } from 'framer-motion';
import PageLayout from '../../components/layout/PageLayout';
import alumniData from '../../data/alumni.json';

const containerVariants = { animate: { transition: { staggerChildren: 0.1 } } };
const itemVariants = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } };

const stats = [
  { label: 'Alumni Worldwide', value: '50,000+' },
  { label: 'Countries', value: '35+' },
  { label: 'Average Package', value: '₹8.5 LPA' },
  { label: 'Entrepreneurial Ventures', value: '200+' },
];

export default function Alumni() {
  return (
    <PageLayout>
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary to-primary-dark">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="label-tag text-secondary-light">Alumni Network</span>
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-white mt-3 mb-6">Our Proud Alumni</h1>
            <p className="text-white/70 max-w-xl mx-auto">A global community of leaders, innovators, and changemakers.</p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative -mt-10 z-20 px-4">
        <div className="max-w-4xl mx-auto glass-card p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-serif text-2xl md:text-3xl font-bold text-white">{s.value}</div>
                <div className="text-sm text-white/60 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Notable Alumni */}
      <section className="section-wrapper">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <h2 className="section-heading gold-underline mx-auto w-fit">Distinguished Alumni</h2>
        </motion.div>

        <motion.div variants={containerVariants} initial="initial" whileInView="animate" viewport={{ once: true }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {alumniData.map((alum) => (
            <motion.div key={alum.id} variants={itemVariants}>
              <motion.div whileHover={{ y: -6 }} className="card-base overflow-hidden group">
                <div className="relative h-64 overflow-hidden">
                  <img src={alum.image} alt={alum.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="font-serif text-xl font-bold text-white">{alum.name}</h3>
                    <p className="text-secondary text-sm">{alum.currentRole}</p>
                  </div>
                </div>
                <div className="p-5">
                  <div className="text-xs text-gray-400 mb-2">{alum.course} • Batch {alum.batch}</div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{alum.achievement}</p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl font-bold text-primary dark:text-white mb-4">Stay Connected</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">Join our alumni network to access exclusive events, mentorship programs, and career opportunities.</p>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="btn-primary">Join Alumni Network</motion.button>
        </div>
      </section>
    </PageLayout>
  );
}
