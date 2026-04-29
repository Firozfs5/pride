import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageLayout from '../../components/layout/PageLayout';
import Button from '../../components/ui/Button';

export default function NotFound() {
  return (
    <PageLayout>
      <section className="min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            className="text-8xl mb-8"
          >
            🎓
          </motion.div>
          <h1 className="font-serif text-6xl md:text-8xl font-bold text-primary dark:text-white mb-4">404</h1>
          <h2 className="font-serif text-2xl md:text-3xl text-gray-600 dark:text-gray-400 mb-6">Page Not Found</h2>
          <p className="text-gray-500 dark:text-gray-500 mb-10 max-w-md mx-auto">
            The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/">
              <Button>Return Home</Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline">Contact Us</Button>
            </Link>
          </div>
        </motion.div>
      </section>
    </PageLayout>
  );
}
