import { motion } from 'framer-motion';
import { useState } from 'react';
import PageLayout from '../../components/layout/PageLayout';
import facultyData from '../../data/faculty.json';

const milestones = [
  { year: '1975', title: 'Foundation', desc: 'Pride First Grade College was established with 3 departments and 200 students.' },
  { year: '1985', title: 'Expansion', desc: 'Added Science and Computer Science departments. Student body grew to 2,000.' },
  { year: '1998', title: 'University Affiliation', desc: 'Gained autonomous status under the state university with accreditation.' },
  { year: '2005', title: 'Research Center', desc: 'Established dedicated research centers in Physics and Biotechnology.' },
  { year: '2015', title: 'NAAC A+ Grade', desc: 'Received NAAC A+ accreditation, recognizing academic and infrastructural excellence.' },
  { year: '2023', title: 'NAAC A++ Grade', desc: 'Upgraded to the highest A++ grade. Crossed 25,000 student enrollment.' },
];

const values = [
  { icon: '🎯', title: 'Excellence', desc: 'Relentless pursuit of academic and research excellence in every discipline.' },
  { icon: '🤝', title: 'Integrity', desc: 'Upholding the highest ethical standards in education, research, and governance.' },
  { icon: '🌍', title: 'Inclusivity', desc: 'Creating an equitable learning environment that celebrates diversity and belonging.' },
];

const accreditations = [
  'NAAC A++ Accredited',
  'UGC Recognized',
  'AICTE Approved (MBA)',
  'ISO 9001:2015 Certified',
  'NIRF Top 100',
];

export default function About() {
  const [deptFilter, setDeptFilter] = useState('all');
  const departments = ['all', ...new Set(facultyData.map((f) => f.department))];
  const filteredFaculty = deptFilter === 'all' ? facultyData : facultyData.filter((f) => f.department === deptFilter);

  return (
    <PageLayout>
      {/* Hero */}
      <section className="relative pt-28 sm:pt-32 pb-16 sm:pb-20 bg-gradient-to-br from-primary to-primary-dark overflow-hidden">
        <div className="absolute inset-0 opacity-10" aria-hidden="true">
          <img src="https://images.unsplash.com/photo-1562774053-701939374585?w=1920&h=800&fit=crop" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <span className="label-tag text-secondary-light">About Us</span>
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-3 mb-4 sm:mb-6">A Legacy of Excellence Since 1975</h1>
              <p className="text-white/80 text-base sm:text-lg leading-relaxed">
                Pride First Grade College has been at the forefront of higher education for over five decades. Our commitment to academic rigor, innovative research, and holistic student development has earned us recognition as one of India&apos;s premier educational institutions.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="hidden sm:block">
              <img src="https://images.unsplash.com/photo-1523050854058-8df90110c476?w=600&h=500&fit=crop" alt="Pride College campus building" className="rounded-2xl shadow-2xl w-full" width={600} height={500} loading="eager" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="section-wrapper">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-10 sm:mb-16">
          <span className="label-tag">Our Foundation</span>
          <h2 className="section-heading gold-underline mx-auto w-fit mt-2">Mission, Vision & Values</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8 mb-12 sm:mb-16">
          <motion.div whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 30 }} viewport={{ once: true }} className="card-base p-6 sm:p-8 border-l-4 border-secondary">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-primary dark:text-white mb-3 sm:mb-4">Our Mission</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm sm:text-base">To empower students with knowledge, skills, and values that enable them to become responsible citizens, innovative leaders, and lifelong learners in a rapidly changing world.</p>
          </motion.div>
          <motion.div whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 30 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="card-base p-6 sm:p-8 border-l-4 border-accent">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-primary dark:text-white mb-3 sm:mb-4">Our Vision</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm sm:text-base">To be a globally recognized center of academic excellence, research innovation, and social transformation, nurturing talent that shapes the future of humanity.</p>
          </motion.div>
        </div>

        <motion.div variants={{ animate: { transition: { staggerChildren: 0.1 } } }} initial="initial" whileInView="animate" viewport={{ once: true }} className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
          {values.map((v) => (
            <motion.div key={v.title} variants={{ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } }} className="card-base p-6 sm:p-8 text-center">
              <div className="text-3xl sm:text-4xl mb-3 sm:mb-4" aria-hidden="true">{v.icon}</div>
              <h4 className="font-serif text-lg sm:text-xl font-semibold text-primary dark:text-white mb-2">{v.title}</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">{v.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Timeline — mobile-friendly left-aligned layout */}
      <section className="py-16 sm:py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10 sm:mb-16">
            <span className="label-tag">Our Journey</span>
            <h2 className="section-heading gold-underline mx-auto w-fit mt-2">Milestones</h2>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
              className="absolute left-4 sm:left-1/2 sm:-translate-x-px w-0.5 bg-gradient-to-b from-secondary via-accent to-primary top-0"
              aria-hidden="true"
            />
            <div className="space-y-8 sm:space-y-12">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`flex items-start gap-4 sm:gap-8 sm:items-center ${
                    /* Mobile: always left-to-right. Desktop: alternating */
                    i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'
                  }`}
                >
                  {/* Mobile dot — left side */}
                  <div className="relative z-10 w-3 h-3 sm:hidden rounded-full bg-secondary border-2 border-white dark:border-gray-950 shadow-lg flex-shrink-0 mt-2" />

                  {/* Content card */}
                  <div className={`flex-1 sm:flex-1 ${i % 2 === 0 ? 'sm:text-right' : 'sm:text-left'}`}>
                    <div className="card-base p-4 sm:p-6 inline-block w-full sm:w-auto">
                      <div className="text-secondary font-bold text-base sm:text-lg mb-1">{m.year}</div>
                      <h4 className="font-serif text-base sm:text-lg font-semibold text-primary dark:text-white mb-1 sm:mb-2">{m.title}</h4>
                      <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">{m.desc}</p>
                    </div>
                  </div>

                  {/* Desktop center dot */}
                  <div className="relative z-10 w-4 h-4 rounded-full bg-secondary border-4 border-white dark:border-gray-950 shadow-lg flex-shrink-0 hidden sm:block" />

                  {/* Desktop spacer */}
                  <div className="flex-1 hidden sm:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Faculty */}
      <section className="section-wrapper">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-8 sm:mb-12">
          <span className="label-tag">Our People</span>
          <h2 className="section-heading gold-underline mx-auto w-fit mt-2">Distinguished Faculty</h2>
        </motion.div>

        <div className="filter-bar">
          {departments.map((d) => (
            <button
              key={d}
              onClick={() => setDeptFilter(d)}
              className={`filter-btn capitalize ${deptFilter === d ? 'filter-btn-active' : 'filter-btn-inactive'}`}
            >
              {d}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredFaculty.map((f) => (
            <motion.div key={f.id} layout whileHover={{ y: -4 }} className="card-base overflow-hidden group">
              <div className="h-40 sm:h-56 overflow-hidden">
                <img src={f.image} alt={f.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" width={400} height={400} />
              </div>
              <div className="p-3 sm:p-5">
                <h4 className="font-serif font-semibold text-sm sm:text-base text-primary dark:text-white truncate">{f.name}</h4>
                <p className="text-xs sm:text-sm text-secondary mb-0.5 sm:mb-1 truncate">{f.title}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{f.qualification}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Accreditations */}
      <section className="py-12 sm:py-16 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-8 sm:mb-10">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-primary dark:text-white">Accreditations & Recognition</h3>
          </motion.div>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {accreditations.map((a) => (
              <motion.div key={a} whileHover={{ scale: 1.05 }} className="bg-white dark:bg-gray-800 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-white transition-colors cursor-default">
                {a}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
