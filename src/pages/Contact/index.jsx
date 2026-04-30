import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDispatch } from 'react-redux';
import PageLayout from '../../components/layout/PageLayout';
import Button from '../../components/ui/Button';
import { addToast } from '../../features/ui/uiSlice';
import { submitContactForm } from '../../services/firebaseService';

const departments = [
  { name: 'Admissions Office', phone: '+91 80 2222 3333', email: 'admissions@pridecollege.edu', hours: 'Mon–Sat: 9 AM – 5 PM' },
  { name: 'Examination Cell', phone: '+91 80 2222 4444', email: 'exams@pridecollege.edu', hours: 'Mon–Fri: 10 AM – 4 PM' },
  { name: 'Placement Cell', phone: '+91 80 2222 5555', email: 'placements@pridecollege.edu', hours: 'Mon–Fri: 9 AM – 5 PM' },
  { name: 'Library', phone: '+91 80 2222 6666', email: 'library@pridecollege.edu', hours: 'Mon–Sat: 8 AM – 9 PM' },
  { name: 'Hostel Office', phone: '+91 80 2222 7777', email: 'hostel@pridecollege.edu', hours: 'Mon–Sat: 9 AM – 6 PM' },
];

export default function Contact() {
  const dispatch = useDispatch();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const [openDept, setOpenDept] = useState(null);

  const handleChange = useCallback((field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value })), []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    await submitContactForm(form);
    setSending(false);
    dispatch(addToast({ type: 'success', message: 'Message sent successfully! We\'ll get back to you soon.' }));
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <PageLayout>
      <section className="page-hero">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="label-tag text-secondary-light">Get in Touch</span>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-6xl font-bold text-white mt-3 mb-4 sm:mb-6">Contact Us</h1>
          </motion.div>
        </div>
      </section>

      <section className="section-wrapper">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Form */}
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-primary dark:text-white mb-4 sm:mb-6">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Name</label>
                <input id="contact-name" type="text" value={form.name} onChange={handleChange('name')} required className="w-full rounded-xl border-gray-300 dark:border-gray-700 dark:bg-gray-800 focus:ring-secondary focus:border-secondary py-2.5 sm:py-3" />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                <input id="contact-email" type="email" value={form.email} onChange={handleChange('email')} required className="w-full rounded-xl border-gray-300 dark:border-gray-700 dark:bg-gray-800 focus:ring-secondary focus:border-secondary py-2.5 sm:py-3" />
              </div>
              <div>
                <label htmlFor="contact-subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Subject</label>
                <input id="contact-subject" type="text" value={form.subject} onChange={handleChange('subject')} required className="w-full rounded-xl border-gray-300 dark:border-gray-700 dark:bg-gray-800 focus:ring-secondary focus:border-secondary py-2.5 sm:py-3" />
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Message</label>
                <textarea id="contact-message" value={form.message} onChange={handleChange('message')} rows={4} required className="w-full rounded-xl border-gray-300 dark:border-gray-700 dark:bg-gray-800 focus:ring-secondary focus:border-secondary" />
              </div>
              <Button type="submit" disabled={sending} className="w-full sm:w-auto">{sending ? 'Sending...' : 'Send Message'}</Button>
            </form>
          </motion.div>

          {/* Info */}
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-primary dark:text-white mb-4 sm:mb-6">Visit Our Campus</h2>
            <div className="card-base p-5 sm:p-6 mb-5 sm:mb-6">
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-lg sm:text-xl flex-shrink-0 mt-0.5" aria-hidden="true">📍</span>
                  <div className="min-w-0">
                    <div className="font-semibold text-sm sm:text-base text-primary dark:text-white">Address</div>
                    <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 break-words">Pride First Grade College, University Road, Rajajinagar, Bangalore - 560010, Karnataka, India</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-lg sm:text-xl flex-shrink-0 mt-0.5" aria-hidden="true">📞</span>
                  <div className="min-w-0">
                    <div className="font-semibold text-sm sm:text-base text-primary dark:text-white">Phone</div>
                    <a href="tel:+918022221111" className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 hover:text-secondary transition-colors">+91 80 2222 1111</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-lg sm:text-xl flex-shrink-0 mt-0.5" aria-hidden="true">✉️</span>
                  <div className="min-w-0">
                    <div className="font-semibold text-sm sm:text-base text-primary dark:text-white">Email</div>
                    <a href="mailto:info@pridecollege.edu" className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 hover:text-secondary transition-colors break-all">info@pridecollege.edu</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden h-48 sm:h-64 bg-gray-200 dark:bg-gray-800">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.4775!2d77.55!3d12.99!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sBangalore!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                title="Pride College campus location on Google Maps"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Department Directory */}
      <section className="py-16 sm:py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-8 sm:mb-12">
            <h2 className="section-heading gold-underline mx-auto w-fit">Department Directory</h2>
          </motion.div>

          <div className="space-y-2 sm:space-y-3">
            {departments.map((dept) => (
              <div key={dept.name} className="card-base overflow-hidden">
                <button
                  onClick={() => setOpenDept(openDept === dept.name ? null : dept.name)}
                  className="w-full flex items-center justify-between p-4 sm:p-5 text-left hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors min-h-[48px]"
                  aria-expanded={openDept === dept.name}
                  aria-controls={`dept-${dept.name.replace(/\s+/g, '-').toLowerCase()}`}
                >
                  <span className="font-semibold text-sm sm:text-base text-primary dark:text-white">{dept.name}</span>
                  <motion.span animate={{ rotate: openDept === dept.name ? 180 : 0 }} className="text-gray-400 flex-shrink-0 ml-2" aria-hidden="true">▼</motion.span>
                </button>
                <AnimatePresence>
                  {openDept === dept.name && (
                    <motion.div
                      id={`dept-${dept.name.replace(/\s+/g, '-').toLowerCase()}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="p-4 sm:p-5 pt-0 border-t border-gray-100 dark:border-gray-800 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 text-sm">
                        <div>
                          <span className="text-gray-400 block text-xs sm:text-sm">Phone</span>
                          <a href={`tel:${dept.phone.replace(/\s/g, '')}`} className="text-primary dark:text-white font-medium text-xs sm:text-sm hover:text-secondary transition-colors">{dept.phone}</a>
                        </div>
                        <div className="min-w-0">
                          <span className="text-gray-400 block text-xs sm:text-sm">Email</span>
                          <a href={`mailto:${dept.email}`} className="text-primary dark:text-white font-medium text-xs sm:text-sm hover:text-secondary transition-colors break-all">{dept.email}</a>
                        </div>
                        <div>
                          <span className="text-gray-400 block text-xs sm:text-sm">Hours</span>
                          <span className="text-primary dark:text-white font-medium text-xs sm:text-sm">{dept.hours}</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
