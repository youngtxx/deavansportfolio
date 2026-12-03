import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig.js';

// One title per route. Detail pages (projects, case studies, blog posts)
// fall back to their section name.
const TITLES = {
  '/': `${siteConfig.tabName} — ${siteConfig.role}`,
  '/about': 'About',
  '/skills': 'Skills & Expertise',
  '/projects': 'Projects',
  '/case-studies': 'Case Studies',
  '/testimonials': 'Testimonials',
  '/blog': 'Blog',
  '/experience': 'Experience',
  '/education': 'Education',
  '/personal': 'Personal Life',
  '/contact': 'Contact',
  '/privacy': 'Privacy Policy',
};

const DESCRIPTIONS = {
  '/about': 'The story behind the work and the soft skills I lead with.',
  '/skills': 'An honest look at my skill levels in project management, data engineering and software development.',
  '/projects': 'Projects I have led and built, with the outcomes.',
  '/case-studies': 'Detailed case studies: the problem, the decision and the measurable result.',
  '/testimonials': 'What colleagues and clients say about working with me.',
  '/blog': 'Articles on project management, data engineering and learning to build software.',
  '/experience': 'Work, attachment and project experience.',
  '/education': 'Formal education, certifications and current learning.',
  '/personal': 'Hobbies, interests and the person behind the work.',
  '/contact': 'Get in touch about a project, a role or a collaboration.',
  '/privacy': 'How this site handles your information.',
};

const SECTION_TITLES = {
  projects: 'Project',
  'case-studies': 'Case Study',
  blog: 'Article',
};

export default function usePageTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    const clean = pathname.replace(/\/$/, '') || '/';
    let title = TITLES[clean];
    if (!title) {
      const section = clean.split('/')[1];
      title = SECTION_TITLES[section] || 'Page not found';
    }
    document.title = clean === '/' ? title : `${title} | ${siteConfig.tabName}`;

    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', DESCRIPTIONS[clean] || siteConfig.description);
  }, [pathname]);
}