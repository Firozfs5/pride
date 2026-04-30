import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageLayout from '../../components/layout/PageLayout';
import Modal from '../../components/ui/Modal';

const clubs = [
  { id: 'c1', name: 'Coding Club', category: 'Technical', members: 120, desc: 'Weekly hackathons, competitive programming, and open-source contributions.', icon: '💻' },
  { id: 'c2', name: 'Drama Society', category: 'Cultural', members: 85, desc: 'Street plays, annual theatre festival, and acting workshops with industry professionals.', icon: '🎭' },
  { id: 'c3', name: 'Cricket Team', category: 'Sports', members: 30, desc: 'State-level cricket team with professional coaching and tournament participation.', icon: '🏏' },
  { id: 'c4', name: 'Photography Club', category: 'Cultural', members: 65, desc: 'Photo walks, exhibitions, and workshops on digital and analog photography.', icon: '📷' },
  { id: 'c5', name: 'Robotics Lab', category: 'Technical', members: 40, desc: 'Build drones, automated systems, and compete in national robotics competitions.', icon: '🤖' },
  { id: 'c6', name: 'NSS Unit', category: 'Social', members: 200, desc: 'Community service, blood donation drives, and rural development projects.', icon: '🤝' },
  { id: 'c7', name: 'Basketball Team', category: 'Sports', members: 25, desc: 'Inter-college champions with dedicated indoor court and fitness training.', icon: '🏀' },
  { id: 'c8', name: 'Music Society', category: 'Cultural', members: 70, desc: 'Band performances, music production workshops, and annual concert.', icon: '🎵' },
];

const facilities = [
  { id: 'f1', name: 'Central Library', desc: '50,000+ books, digital resources, 24/7 reading rooms, and rare manuscripts collection.', image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&h=400&fit=crop', icon: '📚' },
  { id: 'f2', name: 'Sports Complex', desc: 'Olympic-size swimming pool, indoor badminton courts, gymnasium, and athletics track.', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop', icon: '🏋️' },
  { id: 'f3', name: 'Auditorium', desc: '1,200-seat air-conditioned auditorium with professional sound and lighting.', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop', icon: '🎪' },
  { id: 'f4', name: 'Hostel', desc: 'Separate hostels for men and women, Wi-Fi enabled, mess facility, and 24/7 security.', image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=600&h=400&fit=crop', icon: '🏠' },
  { id: 'f5', name: 'Research Labs', desc: 'State-of-the-art labs for AI, Biotech, Physics, and Chemistry with modern equipment.', image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&h=400&fit=crop', icon: '🔬' },
  { id: 'f6', name: 'Cafeteria', desc: 'Multi-cuisine cafeteria, juice bar, and outdoor seating area amidst gardens.', image: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=600&h=400&fit=crop', icon: '🍽️' },
];

const categories = ['All', 'Cultural', 'Technical', 'Sports', 'Social'];

export default function CampusLife() {
  const [clubFilter, setClubFilter] = useState('All');
  const [selectedFacility, setSelectedFacility] = useState(null);

  const filteredClubs = clubFilter === 'All' ? clubs : clubs.filter((c) => c.category === clubFilter);
  const handleCloseFacility = useCallback(() => setSelectedFacility(null), []);

  return (
    <PageLayout>
      {/* Hero with Ken Burns */}
      <section className="relative h-[50vh] sm:h-[60vh] overflow-hidden flex items-center justify-center">
        <motion.div
          className="absolute inset-0"
          animate={{ scale: [1, 1.1, 1], x: [0, -20, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        >
          <img src="https://images.unsplash.com/photo-1523050854058-8df90110c476?w=1920&h=1080&fit=crop" alt="Pride College campus" className="w-full h-full object-cover" loading="eager" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-primary-dark/70 to-primary/80" />
        <div className="relative z-10 text-center px-4 pt-16 sm:pt-20">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="label-tag text-secondary-light">Beyond Academics</span>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-6xl font-bold text-white mt-3">Campus Life</h1>
          </motion.div>
        </div>
      </section>

      {/* Clubs */}
      <section className="section-wrapper">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-8 sm:mb-12">
          <span className="label-tag">Student Activities</span>
          <h2 className="section-heading gold-underline mx-auto w-fit mt-2">Clubs & Societies</h2>
        </motion.div>

        <div className="filter-bar">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setClubFilter(c)}
              className={`filter-btn ${clubFilter === c ? 'filter-btn-active' : 'filter-btn-inactive'}`}
            >
              {c}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {filteredClubs.map((club) => (
              <motion.div key={club.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
                <motion.div whileHover={{ y: -4 }} className="card-base p-5 sm:p-6 h-full">
                  <div className="text-2xl sm:text-3xl mb-2 sm:mb-3" aria-hidden="true">{club.icon}</div>
                  <h3 className="font-serif text-base sm:text-lg font-semibold text-primary dark:text-white mb-1">{club.name}</h3>
                  <span className="text-xs text-secondary font-medium">{club.category} • {club.members} members</span>
                  <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-2 sm:mt-3">{club.desc}</p>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Facilities */}
      <section className="py-16 sm:py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-8 sm:mb-12">
            <span className="label-tag">Infrastructure</span>
            <h2 className="section-heading gold-underline mx-auto w-fit mt-2">World-Class Facilities</h2>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-6">
            {facilities.map((f) => (
              <motion.button
                key={f.id}
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedFacility(f)}
                className="card-base p-4 sm:p-6 text-center hover:shadow-lg transition-shadow"
                aria-label={`View details for ${f.name}`}
              >
                <div className="text-2xl sm:text-3xl mb-2 sm:mb-3" aria-hidden="true">{f.icon}</div>
                <h4 className="font-serif font-semibold text-sm sm:text-base text-primary dark:text-white">{f.name}</h4>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Facility Modal */}
      <Modal isOpen={!!selectedFacility} onClose={handleCloseFacility}>
        {selectedFacility && (
          <div>
            <img src={selectedFacility.image} alt={selectedFacility.name} className="w-full h-48 sm:h-64 object-cover" />
            <div className="p-5 sm:p-6">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-primary dark:text-white mb-2 sm:mb-3">{selectedFacility.name}</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm sm:text-base">{selectedFacility.desc}</p>
            </div>
          </div>
        )}
      </Modal>
    </PageLayout>
  );
}
