import { useEffect, useState } from 'react';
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

  if (selectedPost) {
    return (
      <PageLayout>
        <ScrollProgress />
        <article className="pt-28 pb-20 max-w-3xl mx-auto px-4">
          <button onClick={() => setSelectedPost(null)} className="text-secondary hover:text-secondary-dark mb-6 text-sm font-medium">← Back to Blog</button>
          <Badge>{selectedPost.category}</Badge>
          <h1 className="font-serif text-3xl md:text-5xl font-bold text-primary dark:text-white mt-4 mb-4">{selectedPost.title}</h1>
          <div className="flex items-center gap-4 text-sm text-gray-500 mb-8">
            <span>{formatDate(selectedPost.date)}</span>
            <span>•</span>
            <span>{selectedPost.author}</span>
          </div>
          <img src={selectedPost.image} alt={selectedPost.title} className="w-full h-72 object-cover rounded-2xl mb-8" />
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <p>{selectedPost.content}</p>
          </div>
        </article>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary to-primary-dark">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="label-tag text-secondary-light">Insights & Stories</span>
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-white mt-3 mb-6">College Blog</h1>
          </motion.div>
        </div>
      </section>

      <section className="section-wrapper">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <h3 className="font-serif text-lg font-semibold text-primary dark:text-white mb-4">Categories</h3>
            <div className="space-y-1">
              {categories.map((c) => (
                <button key={c} onClick={() => dispatch(setCategory(c))} className={`block w-full text-left px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${category === c ? 'bg-primary/10 text-primary dark:text-white' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'}`}>
                  {c}
                </button>
              ))}
            </div>
          </aside>

          {/* Posts */}
          <div className="flex-1 space-y-8">
            {filtered.map((post) => (
              <motion.article key={post.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <motion.div whileHover={{ y: -4 }} onClick={() => setSelectedPost(post)} className="card-base overflow-hidden cursor-pointer flex flex-col md:flex-row">
                  <div className="md:w-72 h-48 md:h-auto flex-shrink-0">
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div className="p-6 flex-1">
                    <Badge>{post.category}</Badge>
                    <h3 className="font-serif text-xl font-semibold text-primary dark:text-white mt-2 mb-2">{post.title}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 line-clamp-2">{post.excerpt}</p>
                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <span>{formatDate(post.date)}</span>
                      <span className="text-secondary font-medium">Read Article →</span>
                    </div>
                  </div>
                </motion.div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
