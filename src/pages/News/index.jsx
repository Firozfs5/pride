import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { fetchEvents } from '../../features/events/eventSlice';
import PageLayout from '../../components/layout/PageLayout';
import Badge from '../../components/ui/Badge';
import { formatDate } from '../../utils/formatDate';
import newsData from '../../data/news.json';

const containerVariants = { animate: { transition: { staggerChildren: 0.08 } } };
const itemVariants = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } };

export default function News() {
  const dispatch = useDispatch();
  const { events, status: eventsStatus } = useSelector((s) => s.events);

  useEffect(() => {
    if (eventsStatus === 'idle') dispatch(fetchEvents());
  }, [dispatch, eventsStatus]);

  return (
    <PageLayout>
      <section className="page-hero">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="label-tag text-secondary-light">Stay Updated</span>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-6xl font-bold text-white mt-3 mb-4 sm:mb-6">News & Events</h1>
          </motion.div>
        </div>
      </section>

      {/* News */}
      <section className="section-wrapper">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-8 sm:mb-12">
          <h2 className="section-heading gold-underline mx-auto w-fit">Latest News</h2>
        </motion.div>

        <motion.div variants={containerVariants} initial="initial" whileInView="animate" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
          {newsData.map((news) => (
            <motion.article key={news.id} variants={itemVariants}>
              <motion.div whileHover={{ y: -4 }} className="card-base overflow-hidden h-full flex flex-col sm:flex-row">
                <div className="sm:w-48 h-40 sm:h-auto flex-shrink-0">
                  <img src={news.image} alt={news.title} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="p-4 sm:p-6 flex-1 min-w-0">
                  <Badge>{news.category}</Badge>
                  <h3 className="font-serif text-lg sm:text-xl font-semibold text-primary dark:text-white mt-2 mb-2 line-clamp-2">{news.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-3 line-clamp-2">{news.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span>{formatDate(news.date)}</span>
                    <span className="truncate ml-2">{news.author}</span>
                  </div>
                </div>
              </motion.div>
            </motion.article>
          ))}
        </motion.div>
      </section>

      {/* Events */}
      <section className="py-16 sm:py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-8 sm:mb-12">
            <h2 className="section-heading gold-underline mx-auto w-fit">Upcoming Events</h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
            {events.map((event) => (
              <motion.div key={event.id} whileHover={{ y: -6 }} className="card-base overflow-hidden group">
                <div className="relative h-40 sm:h-48 overflow-hidden">
                  <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                  <div className="absolute top-3 right-3">
                    <Badge variant={event.registrationOpen ? 'success' : 'warning'}>
                      {event.registrationOpen ? 'Open' : 'Closed'}
                    </Badge>
                  </div>
                </div>
                <div className="p-4 sm:p-6">
                  <div className="text-xs sm:text-sm text-secondary font-medium mb-2">{formatDate(event.date)}</div>
                  <h3 className="font-serif text-base sm:text-lg font-semibold text-primary dark:text-white mb-2">{event.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 line-clamp-2">{event.description}</p>
                  <div className="mt-2 sm:mt-3 text-xs text-gray-400">📍 {event.location}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
