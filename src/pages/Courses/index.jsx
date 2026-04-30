import { useEffect, useState, useCallback } from 'react';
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

  const handleSelectCourse = useCallback((course) => dispatch(selectCourse(course)), [dispatch]);
  const handleClose = useCallback(() => { dispatch(clearSelected()); setActiveTab('overview'); }, [dispatch]);

  return (
    <PageLayout>
      {/* Hero */}
      <section className="page-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="label-tag text-secondary-light">Academic Programs</span>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-6xl font-bold text-white mt-3 mb-4 sm:mb-6">Find Your Program</h1>
            <p className="text-white/70 max-w-2xl mx-auto mb-8 sm:mb-10 text-sm sm:text-base">Explore our comprehensive range of programs designed to prepare you for the future.</p>
          </motion.div>

          {/* Search */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="max-w-2xl mx-auto">
            <div className="relative">
              <label htmlFor="course-search" className="sr-only">Search programs</label>
              <input
                id="course-search"
                type="search"
                value={searchQuery}
                onChange={(e) => dispatch(setSearch(e.target.value))}
                placeholder="Search programs, departments..."
                className="w-full px-5 sm:px-6 py-3.5 sm:py-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-secondary/50 text-base sm:text-lg"
              />
              <svg className="absolute right-4 sm:right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Filters + Grid */}
      <section className="section-wrapper">
        <div className="filter-bar" role="tablist" aria-label="Filter by program level">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => dispatch(setFilter(f.value))}
              role="tab"
              aria-selected={activeFilter === f.value}
              className={`filter-btn ${activeFilter === f.value ? 'filter-btn-active shadow-lg shadow-primary/25' : 'filter-btn-inactive'}`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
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
                  whileHover={{ y: -6 }}
                  onClick={() => handleSelectCourse(course)}
                  className="card-base cursor-pointer group h-full flex flex-col"
                >
                  <div className="relative h-40 sm:h-52 overflow-hidden">
                    <img src={course.image} alt={course.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" width={600} height={400} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4">
                      <Badge variant="secondary">{course.degree}</Badge>
                    </div>
                    {course.featured && <div className="absolute top-3 right-3"><Badge variant="warning">⭐ Featured</Badge></div>}
                  </div>
                  <div className="p-4 sm:p-6 flex-1 flex flex-col">
                    <div className="w-10 h-1 rounded-full mb-2 sm:mb-3" style={{ backgroundColor: course.departmentColor }} />
                    <h3 className="font-serif text-lg sm:text-xl font-semibold text-primary dark:text-white mb-2">{course.name}</h3>
                    <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 flex-1 line-clamp-2 mb-3 sm:mb-4">{course.description}</p>
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="font-semibold text-secondary">{course.fee}</span>
                      <span className="text-gray-400">{course.duration} • {course.seats} seats</span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="text-center text-gray-500 dark:text-gray-400 py-12 text-sm">No programs match your search criteria.</p>
        )}
      </section>

      {/* Course Detail Modal */}
      <Modal isOpen={!!selectedCourse} onClose={handleClose}>
        {selectedCourse && (
          <div>
            <div className="relative h-48 sm:h-64">
              <img src={selectedCourse.image} alt={selectedCourse.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6">
                <Badge variant="secondary">{selectedCourse.degree}</Badge>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-2">{selectedCourse.name}</h2>
              </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200 dark:border-gray-800">
              <div className="flex overflow-x-auto -mb-px" role="tablist">
                {['overview', 'curriculum', 'careers', 'faculty'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    role="tab"
                    aria-selected={activeTab === tab}
                    className={`px-4 sm:px-6 py-3 text-xs sm:text-sm font-medium capitalize whitespace-nowrap transition-colors min-h-[44px] ${
                      activeTab === tab ? 'border-b-2 border-secondary text-secondary' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 sm:p-6">
              {activeTab === 'overview' && (
                <div className="space-y-5 sm:space-y-6">
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm sm:text-base">{selectedCourse.description}</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-3 sm:p-4 text-center"><div className="text-xs text-gray-500">Duration</div><div className="font-semibold text-sm sm:text-base text-primary dark:text-white">{selectedCourse.duration}</div></div>
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-3 sm:p-4 text-center"><div className="text-xs text-gray-500">Fee</div><div className="font-semibold text-sm sm:text-base text-primary dark:text-white">{selectedCourse.fee}</div></div>
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-3 sm:p-4 text-center"><div className="text-xs text-gray-500">Seats</div><div className="font-semibold text-sm sm:text-base text-primary dark:text-white">{selectedCourse.seats}</div></div>
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-3 sm:p-4 text-center"><div className="text-xs text-gray-500">Dept</div><div className="font-semibold text-sm sm:text-base text-primary dark:text-white truncate">{selectedCourse.department}</div></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm sm:text-base text-primary dark:text-white mb-2 sm:mb-3">Highlights</h4>
                    <ul className="space-y-1.5 sm:space-y-2">{selectedCourse.highlights.map((h, i) => <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400"><span className="text-secondary mt-0.5 flex-shrink-0" aria-hidden="true">✓</span>{h}</li>)}</ul>
                  </div>
                  <div><h4 className="font-semibold text-sm sm:text-base text-primary dark:text-white mb-2">Eligibility</h4><p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{selectedCourse.eligibility}</p></div>
                </div>
              )}
              {activeTab === 'curriculum' && (
                <div className="space-y-2 sm:space-y-3">
                  {selectedCourse.curriculum.map((sem) => (
                    <CurriculumAccordion key={sem.semester} semester={sem} />
                  ))}
                </div>
              )}
              {activeTab === 'careers' && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
                  {selectedCourse.careers.map((c) => <div key={c} className="bg-gray-50 dark:bg-gray-800 rounded-xl p-3 sm:p-4 text-center text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">{c}</div>)}
                </div>
              )}
              {activeTab === 'faculty' && (
                <p className="text-gray-500 dark:text-gray-400 text-sm">Faculty information for the {selectedCourse.department} department is available on the <a href="/departments" className="text-secondary underline">Departments page</a>.</p>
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
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-3 sm:p-4 text-left hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors min-h-[44px]"
        aria-expanded={open}
      >
        <span className="font-medium text-sm sm:text-base text-primary dark:text-white">Semester {semester.semester}</span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} className="text-gray-400 flex-shrink-0 ml-2" aria-hidden="true">▼</motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
            <div className="p-3 sm:p-4 pt-0 border-t border-gray-100 dark:border-gray-800">
              <ul className="space-y-1.5 sm:space-y-2">
                {semester.subjects.map((s, i) => <li key={i} className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2"><span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary/10 dark:bg-primary-light/20 flex items-center justify-center text-[10px] sm:text-xs text-primary dark:text-blue-300 flex-shrink-0">{i + 1}</span>{s}</li>)}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
