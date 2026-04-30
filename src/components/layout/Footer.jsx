import { Link } from 'react-router-dom';
import { SOCIAL_LINKS } from '../../constants/navigation';

const footerLinks = [
  {
    title: 'Academics',
    links: [
      { label: 'Programs', path: '/courses' },
      { label: 'Departments', path: '/departments' },
      { label: 'Faculty', path: '/about' },
      { label: 'Research', path: '/about' },
    ],
  },
  {
    title: 'Campus',
    links: [
      { label: 'Campus Life', path: '/campus-life' },
      { label: 'Library', path: '/campus-life' },
      { label: 'Sports', path: '/campus-life' },
      { label: 'Hostel', path: '/campus-life' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'Contact Us', path: '/contact' },
      { label: 'Alumni', path: '/alumni' },
      { label: 'News', path: '/news' },
      { label: 'Blog', path: '/blog' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-primary dark:bg-gray-950 text-white" role="contentinfo">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-12">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-2 lg:col-span-2">
            <div className="flex items-center gap-3 mb-5 sm:mb-6">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-secondary to-secondary-dark flex items-center justify-center text-white font-serif font-bold text-xl sm:text-2xl shadow-lg flex-shrink-0">
                P
              </div>
              <div>
                <div className="font-serif font-bold text-lg sm:text-xl">Pride First Grade College</div>
                <div className="text-[10px] sm:text-xs tracking-[0.2em] uppercase text-white/60">Excellence in Education</div>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-5 sm:mb-6 max-w-sm">
              Shaping tomorrow&apos;s leaders through academic excellence, innovation, and holistic development since 1975. NAAC A++ accredited institution.
            </p>
            <div className="flex gap-2 sm:gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  aria-label={`Follow us on ${social.label}`}
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10 hover:bg-secondary hover:text-primary-dark flex items-center justify-center transition-colors duration-300"
                >
                  <span className="text-sm">{social.label.charAt(0)}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {footerLinks.map((col) => (
            <nav key={col.title} aria-label={`${col.title} links`}>
              <h4 className="font-serif font-semibold text-base sm:text-lg mb-3 sm:mb-4">{col.title}</h4>
              <ul className="space-y-2 sm:space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-sm text-white/60 hover:text-secondary transition-colors duration-200 inline-block py-0.5"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <p className="text-xs sm:text-sm text-white/50 text-center sm:text-left">
            © {new Date().getFullYear()} Pride First Grade College. All rights reserved.
          </p>
          <div className="flex gap-4 sm:gap-6 text-xs sm:text-sm text-white/50">
            <a href="#" className="hover:text-white/80 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white/80 transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-white/80 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
