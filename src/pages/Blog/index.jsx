import { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { fetchPosts, setCategory } from '../../features/blog/blogSlice';
import PageLayout from '../../components/layout/PageLayout';
import ScrollProgress from '../../components/ui/ScrollProgress';
import Badge from '../../components/ui/Badge';
import { formatDate } from '../../utils/formatDate';

const categories = ['all', 'achievements', 'infrastructure', 'partnerships', 'campus'];

export default function Blog() {
  const dispatch = useDispatch();
  const { posts, category, status } = useSelector((s) => s.blog);
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    if (status === 'idle') dispatch(fetchPosts());
  }, [dispatch, status]);

  const filtered = category === 'all' ? posts : posts.filter((p) => p.category === category);
  const handleBack = useCallback(() => setSelectedPost(null), []);

  if (selectedPost) {
    return (
      <PageLayout>
        <ScrollProgress />
        <article className="pt-24 sm:pt-28 pb-16 sm:pb-20 max-w-3xl mx-auto px-4 sm:px-6">
          <button onClick={handleBack} className="text-secondary hover:text-secondary-dark mb-4 sm:mb-6 text-sm font-medium min-h-[44px] flex items-center">← Back to Blog</button>
          <Badge>{selectedPost.category}</Badge>
          <h1 className="font-serif text-2xl sm:text-3xl md:text-5xl font-bold text-primary dark:text-white mt-3 sm:mt-4 mb-3 sm:mb-4">{selectedPost.title}</h1>
          <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm text-gray-500 mb-6 sm:mb-8">
            <span>{formatDate(selectedPost.date)}</span>
            <span aria-hidden="true">•</span>
            <span>{selectedPost.author}</span>
          </div>
          <img src={selectedPost.image} alt={selectedPost.title} className="w-full h-48 sm:h-72 object-cover rounded-2xl mb-6 sm:mb-8" />
          <div className="prose prose-sm sm:prose-lg dark:prose-invert max-w-none">
            <p>{selectedPost.content}</p>
          </div>
        </article>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <section className="page-hero">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="label-tag text-secondary-light">Insights & Stories</span>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-6xl font-bold text-white mt-3 mb-4 sm:mb-6">College Blog</h1>
          </motion.div>
        </div>
      </section>

      <section className="section-wrapper">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Sidebar — horizontal scroll on mobile, vertical on desktop */}
          <aside className="lg:w-64 flex-shrink-0">
            <h3 className="font-serif text-base sm:text-lg font-semibold text-primary dark:text-white mb-3 sm:mb-4">Categories</h3>
            <div className="flex lg:flex-col gap-1 overflow-x-auto pb-2 lg:pb-0 -mx-1 px-1">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => dispatch(setCategory(c))}
                  className={`whitespace-nowrap lg:w-full text-left px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors flex-shrink-0 min-h-[40px] ${
                    category === c
                      ? 'bg-primary/10 text-primary dark:text-white'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </aside>

          {/* Posts */}
          <div className="flex-1 space-y-5 sm:space-y-8 min-w-0">
            {filtered.map((post) => (
              <motion.article key={post.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <motion.div whileHover={{ y: -4 }} onClick={() => setSelectedPost(post)} className="card-base overflow-hidden cursor-pointer flex flex-col sm:flex-row">
                  <div className="sm:w-56 md:w-72 h-40 sm:h-auto flex-shrink-0">
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div className="p-4 sm:p-6 flex-1 min-w-0">
                    <Badge>{post.category}</Badge>
                    <h3 className="font-serif text-lg sm:text-xl font-semibold text-primary dark:text-white mt-2 mb-2 line-clamp-2">{post.title}</h3>
                    <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-3 sm:mb-4 line-clamp-2">{post.excerpt}</p>
                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <span>{formatDate(post.date)}</span>
                      <span className="text-secondary font-medium">Read Article →</span>
                    </div>
                  </div>
                </motion.div>
              </motion.article>
            ))}
            {filtered.length === 0 && (
              <p className="text-gray-500 dark:text-gray-400 text-center py-12 text-sm">No posts found in this category.</p>
            )}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
