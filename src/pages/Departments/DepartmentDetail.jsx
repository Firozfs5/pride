import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import PageLayout from '../../components/layout/PageLayout';
import facultyData from '../../data/faculty.json';
import coursesData from '../../data/courses.json';

const deptMap = {
  'computer-science': { name: 'Computer Science', color: '#185FA5', deptKey: 'Computer Science', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1920&h=600&fit=crop' },
  'commerce': { name: 'Commerce', color: '#BA7517', deptKey: 'Commerce', image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1920&h=600&fit=crop' },
  'science': { name: 'Science', color: '#0F6E56', deptKey: 'Science', image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=1920&h=600&fit=crop' },
  'arts': { name: 'Arts & Humanities', color: '#534AB7', deptKey: 'Arts', image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1920&h=600&fit=crop' },
  'management': { name: 'Management', color: '#993C1D', deptKey: 'Management', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&h=600&fit=crop' },
};

export default function DepartmentDetail() {
  const { slug } = useParams();
  const dept = deptMap[slug];

  if (!dept) {
    return (
      <PageLayout>
        <div className="min-h-screen flex items-center justify-center pt-20 px-4">
          <div className="text-center">
            <h2 className="text-xl sm:text-2xl text-gray-500 mb-4">Department not found</h2>
            <Link to="/departments" className="text-secondary hover:text-secondary-dark font-medium">← Back to Departments</Link>
          </div>
        </div>
      </PageLayout>
    );
  }

  const faculty = facultyData.filter((f) => f.department === dept.deptKey);
  const courses = coursesData.filter((c) => c.department === dept.deptKey);

  return (
    <PageLayout>
      <section className="relative pt-28 sm:pt-32 pb-16 sm:pb-20" style={{ background: `linear-gradient(135deg, ${dept.color}, ${dept.color}dd)` }}>
        <div className="absolute inset-0 opacity-15" aria-hidden="true">
          <img src={dept.image} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <Link to="/departments" className="text-white/60 hover:text-white text-sm mb-4 inline-block">← All Departments</Link>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-6xl font-bold text-white mt-3 mb-3 sm:mb-4">Department of {dept.name}</h1>
            <p className="text-white/70 max-w-xl mx-auto text-sm sm:text-base">Advancing knowledge and innovation in {dept.name.toLowerCase()} through excellence in teaching and research.</p>
          </motion.div>
        </div>
      </section>

      {/* Courses */}
      <section className="section-wrapper">
        <h2 className="section-heading gold-underline mb-6 sm:mb-8">Programs Offered</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {courses.map((c) => (
            <motion.div key={c.id} whileHover={{ y: -4 }} className="card-base p-5 sm:p-6">
              <h3 className="font-serif text-base sm:text-lg font-semibold text-primary dark:text-white mb-2">{c.name}</h3>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-3 line-clamp-2">{c.description}</p>
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-secondary font-semibold">{c.fee}</span>
                <span className="text-gray-400">{c.duration}</span>
              </div>
            </motion.div>
          ))}
          {courses.length === 0 && <p className="text-gray-500 col-span-full text-sm">No programs listed for this department.</p>}
        </div>
      </section>

      {/* Faculty */}
      <section className="py-16 sm:py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="section-heading gold-underline mb-6 sm:mb-8">Faculty Members</h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {faculty.map((f) => (
              <motion.div key={f.id} whileHover={{ y: -4 }} className="card-base overflow-hidden">
                <div className="h-36 sm:h-48 overflow-hidden">
                  <img src={f.image} alt={f.name} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="p-3 sm:p-5">
                  <h4 className="font-serif font-semibold text-sm sm:text-base text-primary dark:text-white truncate">{f.name}</h4>
                  <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 truncate">{f.title}</p>
                  <p className="text-xs text-gray-400 mt-0.5 sm:mt-1 truncate">{f.specialization}</p>
                </div>
              </motion.div>
            ))}
            {faculty.length === 0 && <p className="text-gray-500 col-span-full text-sm">Faculty information coming soon.</p>}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
