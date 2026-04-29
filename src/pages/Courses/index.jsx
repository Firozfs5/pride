import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { fetchCourses, setFilter, setSearch, selectCourse, clearSelected } from '../../features/courses/courseSlice';
import PageLayout from '../../components/layout/PageLayout';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';

const filters = [
  { label: 'All Programs', value: 'all' },
  { label: 'Undergraduate', value: 'undergraduate' },
  { label: 'Postgraduate', value: 'postgraduate' },
];

export default function Courses() {
  const dispatch = useDispatch();
  const { filtered, activeFilter, searchQuery, selectedCourse, status } = useSelector((s) => s.courses);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (status === 'idle') dispatch(fetchCourses());
  }, [dispatch, status]);

  const handleSelectCourse = (course) => dispatch(selectCourse(course));
  const handleClose = () => { dispatch(clearSelected()); setActiveTab('overview'); };

  return (
    <PageLayout>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary to-primary-dark">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="label-tag text-secondary-light">Academic Programs</span>
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-white mt-3 mb-6">Find Your Program</h1>
            <p className="text-white/70 max-w-2xl mx-auto mb-10">Explore our comprehensive range of programs designed to prepare you for the future.</p>
          </motion.div>

          {/* Search */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="max-w-2xl mx-auto">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => dispatch(setSearch(e.target.value))}
                placeholder="Search programs, departments..."
                className="w-full px-6 py-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-secondary/50 text-lg"
              />
              <svg className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Filters + Grid */}
      <section className="section-wrapper">
        <div className="flex justify-center gap-2 mb-10">
          {filters.map((f) => (
            <button key={f.value} onClick={() => dispatch(setFilter(f.value))} className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${activeFilter === f.value ? 'bg-primary text-white shadow-lg shadow-primary/25' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:bg-gray-50'}`}>
              {f.label}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((course) => (
              <motion.div
                key={course.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  layoutId={`course-card-${course.id}`}
                  whileHover={{ y: -6 }}
                  onClick={() => handleSelectCourse(course)}
                  className="card-base cursor-pointer group h-full flex flex-col"
                >
                  <div className="relative h-52 overflow-hidden">
                    <img src={course.image} alt={course.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" width={600} height={400} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <Badge variant="secondary">{course.degree}</Badge>
                    </div>
                    {course.featured && <div className="absolute top-3 right-3"><Badge variant="warning">⭐ Featured</Badge></div>}
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="w-10 h-1 rounded-full mb-3" style={{ backgroundColor: course.departmentColor }} />
                    <h3 className="font-serif text-xl font-semibold text-primary dark:text-white mb-2">{course.name}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 flex-1 line-clamp-2 mb-4">{course.description}</p>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold text-secondary">{course.fee}</span>
                      <span className="text-gray-400">{course.duration} • {course.seats} seats</span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Course Detail Modal */}
      <Modal isOpen={!!selectedCourse} layoutId={selectedCourse ? `course-card-${selectedCourse.id}` : undefined} onClose={handleClose}>
        {selectedCourse && (
          <div>
            <div className="relative h-64">
              <img src={selectedCourse.image} alt={selectedCourse.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <Badge variant="secondary">{selectedCourse.degree}</Badge>
                <h2 className="font-serif text-3xl font-bold text-white mt-2">{selectedCourse.name}</h2>
              </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200 dark:border-gray-800">
              <div className="flex overflow-x-auto">
                {['overview', 'curriculum', 'careers', 'faculty'].map((tab) => (
                  <button key={tab} onClick={() => setActiveTab(tab)} className={`px-6 py-3 text-sm font-medium capitalize whitespace-nowrap transition-colors ${activeTab === tab ? 'border-b-2 border-secondary text-secondary' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}>
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6">
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{selectedCourse.description}</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 text-center"><div className="text-sm text-gray-500">Duration</div><div className="font-semibold text-primary dark:text-white">{selectedCourse.duration}</div></div>
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 text-center"><div className="text-sm text-gray-500">Fee</div><div className="font-semibold text-primary dark:text-white">{selectedCourse.fee}</div></div>
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 text-center"><div className="text-sm text-gray-500">Seats</div><div className="font-semibold text-primary dark:text-white">{selectedCourse.seats}</div></div>
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 text-center"><div className="text-sm text-gray-500">Dept</div><div className="font-semibold text-primary dark:text-white">{selectedCourse.department}</div></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary dark:text-white mb-3">Highlights</h4>
                    <ul className="space-y-2">{selectedCourse.highlights.map((h, i) => <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400"><span className="text-secondary mt-0.5">✓</span>{h}</li>)}</ul>
                  </div>
                  <div><h4 className="font-semibold text-primary dark:text-white mb-2">Eligibility</h4><p className="text-sm text-gray-600 dark:text-gray-400">{selectedCourse.eligibility}</p></div>
                </div>
              )}
              {activeTab === 'curriculum' && (
                <div className="space-y-3">
                  {selectedCourse.curriculum.map((sem) => (
                    <CurriculumAccordion key={sem.semester} semester={sem} />
                  ))}
                </div>
              )}
              {activeTab === 'careers' && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {selectedCourse.careers.map((c) => <div key={c} className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 text-center text-sm font-medium text-gray-700 dark:text-gray-300">{c}</div>)}
                </div>
              )}
              {activeTab === 'faculty' && (
                <p className="text-gray-500 dark:text-gray-400">Faculty information for the {selectedCourse.department} department is available on the <a href="/departments" className="text-secondary underline">Departments page</a>.</p>
              )}
            </div>
          </div>
        )}
      </Modal>
    </PageLayout>
  );
}

function CurriculumAccordion({ semester }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
        <span className="font-medium text-primary dark:text-white">Semester {semester.semester}</span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} className="text-gray-400">▼</motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
            <div className="p-4 pt-0 border-t border-gray-100 dark:border-gray-800">
              <ul className="space-y-2">
                {semester.subjects.map((s, i) => <li key={i} className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2"><span className="w-6 h-6 rounded-full bg-primary/10 dark:bg-primary-light/20 flex items-center justify-center text-xs text-primary dark:text-blue-300">{i + 1}</span>{s}</li>)}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
