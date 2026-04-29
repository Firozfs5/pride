import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchCourses, setFilter } from '../../features/courses/courseSlice';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';

const filters = [
  { label: 'All', value: 'all' },
  { label: 'Undergraduate', value: 'undergraduate' },
  { label: 'Postgraduate', value: 'postgraduate' },
];

const containerVariants = {
  animate: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

export default function CoursesPreview() {
  const dispatch = useDispatch();
  const { filtered, activeFilter, status } = useSelector((s) => s.courses);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchCourses());
    }
  }, [dispatch, status]);

  const displayed = filtered.slice(0, 4);

  return (
    <section className="py-20 md:py-28 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="label-tag">Academic Programs</span>
          <h2 className="section-heading gold-underline mx-auto w-fit mt-2">
            Discover Your Path
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-6 max-w-2xl mx-auto">
            Choose from our comprehensive range of undergraduate and postgraduate programs designed to prepare you for the challenges of tomorrow.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <div className="flex justify-center gap-2 mb-10">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => dispatch(setFilter(f.value))}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                activeFilter === f.value
                  ? 'bg-primary text-white dark:bg-white dark:text-primary'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Course cards */}
        <motion.div
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {displayed.map((course) => (
            <motion.div key={course.id} variants={cardVariants}>
              <Link to={`/courses`}>
                <motion.div
                  whileHover={{ y: -6 }}
                  className="card-base h-full flex flex-col group"
                  layoutId={`course-card-${course.id}`}
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={course.image}
                      alt={course.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                      width={600}
                      height={400}
                    />
                    <div className="absolute top-3 right-3">
                      <Badge variant="secondary">{course.duration}</Badge>
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div
                      className="w-8 h-1 rounded-full mb-3"
                      style={{ backgroundColor: course.departmentColor }}
                    />
                    <h3 className="font-serif text-lg font-semibold text-primary dark:text-white mb-2">{course.name}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 flex-1 line-clamp-2">{course.description}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-sm font-semibold text-secondary">{course.fee}</span>
                      <span className="text-xs text-gray-400">{course.seats} seats</span>
                    </div>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <div className="text-center mt-12">
          <Link to="/courses">
            <Button variant="outline">View All Programs →</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
