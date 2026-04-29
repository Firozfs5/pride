export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  {
    label: 'Academics',
    path: '/courses',
    children: [
      { label: 'All Programs', path: '/courses' },
      { label: 'Departments', path: '/departments' },
    ],
  },
  { label: 'Admissions', path: '/admissions' },
  { label: 'Campus Life', path: '/campus-life' },
  { label: 'News & Events', path: '/news' },
  { label: 'Blog', path: '/blog' },
  { label: 'Alumni', path: '/alumni' },
  { label: 'Contact', path: '/contact' },
];

export const QUICK_LINKS = [
  { id: 'ql1', title: 'Apply Now', description: 'Start your admission process', icon: '🎓', path: '/admissions' },
  { id: 'ql2', title: 'Programs', description: 'Explore our courses', icon: '📚', path: '/courses' },
  { id: 'ql3', title: 'Campus Tour', description: 'Experience our campus', icon: '🏛️', path: '/campus-life' },
  { id: 'ql4', title: 'Placements', description: 'Career opportunities', icon: '💼', path: '/alumni' },
];

export const SOCIAL_LINKS = [
  { label: 'Facebook', url: '#', icon: 'facebook' },
  { label: 'Twitter', url: '#', icon: 'twitter' },
  { label: 'Instagram', url: '#', icon: 'instagram' },
  { label: 'LinkedIn', url: '#', icon: 'linkedin' },
  { label: 'YouTube', url: '#', icon: 'youtube' },
];
