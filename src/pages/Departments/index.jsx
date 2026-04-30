import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageLayout from '../../components/layout/PageLayout';

const departments = [
  { slug: 'computer-science', name: 'Computer Science', color: '#185FA5', icon: '💻', hod: 'Dr. Ananya Sharma', students: 480, description: 'Cutting-edge programs in AI, ML, and full-stack development.' },
  { slug: 'commerce', name: 'Commerce', color: '#BA7517', icon: '📊', hod: 'Prof. Ramesh Iyer', students: 720, description: 'Finance, accounting, and business analytics programs.' },
  { slug: 'science', name: 'Science', color: '#0F6E56', icon: '🔬', hod: 'Dr. Priya Nair', students: 560, description: 'Physics, Chemistry, Mathematics, and Biotechnology.' },
  { slug: 'arts', name: 'Arts & Humanities', color: '#534AB7', icon: '📚', hod: 'Prof. Vikram Desai', students: 320, description: 'Literature, languages, and cultural studies.' },
  { slug: 'management', name: 'Management', color: '#993C1D', icon: '🎯', hod: 'Dr. Meera Krishnan', students: 240, description: 'MBA and management programs with industry focus.' },
];

const containerVariants = { animate: { transition: { staggerChildren: 0.1 } } };
const cardVariants = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } };

export default function Departments() {
  return (
    <PageLayout>
      <section className="page-hero">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="label-tag text-secondary-light">Academic Divisions</span>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-6xl font-bold text-white mt-3 mb-4 sm:mb-6">Our Departments</h1>
            <p className="text-white/70 max-w-xl mx-auto text-sm sm:text-base">Five world-class departments driving academic excellence and innovative research.</p>
          </motion.div>
        </div>
      </section>

      <section className="section-wrapper">
        <motion.div variants={containerVariants} initial="initial" whileInView="animate" viewport={{ once: true }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
          {departments.map((dept) => (
            <motion.div key={dept.slug} variants={cardVariants}>
              <Link to={`/departments/${dept.slug}`}>
                <motion.div whileHover={{ y: -6, scale: 1.01 }} className="card-base p-5 sm:p-8 h-full group cursor-pointer border-t-4" style={{ borderTopColor: dept.color }}>
                  <div className="text-3xl sm:text-4xl mb-3 sm:mb-4" aria-hidden="true">{dept.icon}</div>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-primary dark:text-white mb-2">{dept.name}</h3>
                  <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-3 sm:mb-4">{dept.description}</p>
                  <div className="flex flex-col xs:flex-row xs:items-center xs:justify-between text-xs sm:text-sm gap-1">
                    <span className="text-gray-400 truncate">HOD: {dept.hod}</span>
                    <span className="font-semibold" style={{ color: dept.color }}>{dept.students} students</span>
                  </div>
                  <div className="mt-3 sm:mt-4 text-secondary text-sm font-medium group-hover:translate-x-1 transition-transform">Explore Department →</div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </PageLayout>
  );
}
