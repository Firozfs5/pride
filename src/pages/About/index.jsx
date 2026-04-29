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
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary to-primary-dark overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1562774053-701939374585?w=1920&h=800&fit=crop" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <span className="label-tag text-secondary-light">About Us</span>
              <h1 className="font-serif text-4xl md:text-6xl font-bold text-white mt-3 mb-6">A Legacy of Excellence Since 1975</h1>
              <p className="text-white/80 text-lg leading-relaxed">
                Pride First Grade College has been at the forefront of higher education for over five decades. Our commitment to academic rigor, innovative research, and holistic student development has earned us recognition as one of India&apos;s premier educational institutions.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
              <img src="https://images.unsplash.com/photo-1523050854058-8df90110c476?w=600&h=500&fit=crop" alt="Campus" className="rounded-2xl shadow-2xl" width={600} height={500} loading="eager" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="section-wrapper">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16">
          <span className="label-tag">Our Foundation</span>
          <h2 className="section-heading gold-underline mx-auto w-fit mt-2">Mission, Vision & Values</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <motion.div whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 30 }} viewport={{ once: true }} className="card-base p-8 border-l-4 border-secondary">
            <h3 className="font-serif text-2xl font-bold text-primary dark:text-white mb-4">Our Mission</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">To empower students with knowledge, skills, and values that enable them to become responsible citizens, innovative leaders, and lifelong learners in a rapidly changing world.</p>
          </motion.div>
          <motion.div whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 30 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="card-base p-8 border-l-4 border-accent">
            <h3 className="font-serif text-2xl font-bold text-primary dark:text-white mb-4">Our Vision</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">To be a globally recognized center of academic excellence, research innovation, and social transformation, nurturing talent that shapes the future of humanity.</p>
          </motion.div>
        </div>

        <motion.div variants={{ animate: { transition: { staggerChildren: 0.1 } } }} initial="initial" whileInView="animate" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((v) => (
            <motion.div key={v.title} variants={{ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } }} className="card-base p-8 text-center">
              <div className="text-4xl mb-4">{v.icon}</div>
              <h4 className="font-serif text-xl font-semibold text-primary dark:text-white mb-2">{v.title}</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">{v.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <span className="label-tag">Our Journey</span>
            <h2 className="section-heading gold-underline mx-auto w-fit mt-2">Milestones</h2>
          </motion.div>

          <div className="relative">
            <motion.div initial={{ height: 0 }} whileInView={{ height: '100%' }} viewport={{ once: true }} transition={{ duration: 1.5, ease: 'easeInOut' }} className="absolute left-1/2 -translate-x-px w-0.5 bg-gradient-to-b from-secondary via-accent to-primary top-0" />
            <div className="space-y-12">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`flex items-center gap-8 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                >
                  <div className={`flex-1 ${i % 2 === 0 ? 'text-right' : 'text-left'}`}>
                    <div className="card-base p-6 inline-block">
                      <div className="text-secondary font-bold text-lg mb-1">{m.year}</div>
                      <h4 className="font-serif text-lg font-semibold text-primary dark:text-white mb-2">{m.title}</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{m.desc}</p>
                    </div>
                  </div>
                  <div className="relative z-10 w-4 h-4 rounded-full bg-secondary border-4 border-white dark:border-gray-950 shadow-lg flex-shrink-0" />
                  <div className="flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Faculty */}
      <section className="section-wrapper">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <span className="label-tag">Our People</span>
          <h2 className="section-heading gold-underline mx-auto w-fit mt-2">Distinguished Faculty</h2>
        </motion.div>

        <div className="flex justify-center gap-2 mb-10 flex-wrap">
          {departments.map((d) => (
            <button key={d} onClick={() => setDeptFilter(d)} className={`px-5 py-2 rounded-full text-sm font-medium capitalize transition-colors ${deptFilter === d ? 'bg-primary text-white' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:bg-gray-100'}`}>
              {d}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredFaculty.map((f) => (
            <motion.div key={f.id} layout whileHover={{ y: -4 }} className="card-base overflow-hidden group">
              <div className="h-56 overflow-hidden">
                <img src={f.image} alt={f.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" width={400} height={400} />
              </div>
              <div className="p-5">
                <h4 className="font-serif font-semibold text-primary dark:text-white">{f.name}</h4>
                <p className="text-sm text-secondary mb-1">{f.title}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{f.qualification}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Accreditations */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <h3 className="font-serif text-2xl font-bold text-primary dark:text-white">Accreditations & Recognition</h3>
          </motion.div>
          <div className="flex flex-wrap justify-center gap-4">
            {accreditations.map((a) => (
              <motion.div key={a} whileHover={{ scale: 1.05 }} className="bg-white dark:bg-gray-800 px-6 py-3 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-white transition-colors cursor-default">
                {a}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
