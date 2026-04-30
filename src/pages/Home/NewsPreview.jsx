import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import newsData from '../../data/news.json';
import { formatDate } from '../../utils/formatDate';
import Badge from '../../components/ui/Badge';

const containerVariants = {
  animate: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

export default function NewsPreview() {
  const latest = newsData.slice(0, 3);

  return (
    <section className="py-16 md:py-28 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-12"
        >
          <span className="label-tag">Latest Updates</span>
          <h2 className="section-heading gold-underline mx-auto w-fit mt-2">News & Highlights</h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8"
        >
          {latest.map((news) => (
            <motion.div key={news.id} variants={cardVariants}>
              <Link to="/news">
                <motion.article whileHover={{ y: -6 }} className="card-base h-full flex flex-col group">
                  <div className="relative h-40 sm:h-48 overflow-hidden">
                    <img
                      src={news.image}
                      alt={news.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                      width={600}
                      height={400}
                    />
                    <div className="absolute top-3 left-3">
                      <Badge>{news.category}</Badge>
                    </div>
                  </div>
                  <div className="p-4 sm:p-6 flex-1 flex flex-col">
                    <time className="text-xs text-gray-400 mb-2">{formatDate(news.date)}</time>
                    <h3 className="font-serif text-base sm:text-lg font-semibold text-primary dark:text-white mb-2 line-clamp-2">{news.title}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 flex-1 line-clamp-2 sm:line-clamp-3">{news.excerpt}</p>
                    <span className="mt-3 sm:mt-4 text-sm font-medium text-secondary group-hover:text-secondary-dark transition-colors">
                      Read More →
                    </span>
                  </div>
                </motion.article>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
