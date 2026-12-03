// =====================================================================
// SITE SETTINGS — every name, link and contact detail on the site comes
// from this one file. Run `npm run check` to see what is still a TODO.
// =====================================================================

export const siteConfig = {
  // Shown in the header, footer, résumé and page titles.
  // TODO: add your full name here if you want it shown instead of "Young".
  name: 'Young',
  // Shown in the BROWSER TAB title only (your real name). The site itself keeps "Young".
  tabName: 'Deavan',
  // The two letters used in the YT logo (header, favicon, hero).
  initials: ['Y', 'T'],

  role: 'Project Manager',
  tagline: 'Project Manager with a BSc in Computer Science, working across data analysis, Python and AI.',

  email: 'deavantyga@gmail.com',
  phone: '+254 745 338 583',
  phoneDigits: '254745338583', // used for the WhatsApp link: country code + number, no + or spaces

  location: 'Kenya',
  timezone: 'East Africa Time (UTC+3)',
  availability: 'Open to remote and hybrid work',

  // TODO: your live address once deployed. For GitHub Pages it is
  // https://youngtxx.github.io/<repo-name> (or https://youngtxx.github.io
  // if the repo is named youngtxx.github.io).
  siteUrl: 'https://youngtxx.github.io/portfolio',
  description:
    'Project Manager with a BSc in Computer Science. Projects, case studies and experience across project management, data analysis, Python and AI.',
  keywords: 'project manager portfolio, computer science, data analysis, python, AI, Kenya',

  // TODO: the date you last reviewed the privacy page, e.g. 'December 2026'
  privacyUpdated: 'December 2026',

  socials: {
    github: 'https://github.com/youngtxx',
    linkedin: 'https://www.linkedin.com/in/carrey-deavan-964188358',
  },

  // Message that is already written when a visitor opens Gmail or WhatsApp.
  messages: {
    emailSubject: 'Enquiry about your services',
    emailBody:
      'Hello,\n\nI came across your portfolio and I am interested in your services.\n\nWhat I need help with:\n- \n\nTimeline:\n- \n\nPlease let me know a good time to talk.\n\nThank you,\n',
    whatsapp:
      'Hello, I came across your portfolio and I am interested in your services. I would like to talk about: ',
  },

  hero: {
    eyebrow: 'Project Manager · Data Analysis · Python & AI',
    headline: 'I lead projects from first idea to delivery.',
    intro:
      'I manage creative and technical programmes, and I build the data and software skills to make them run better. Currently Program Manager and COO at Nettoon, and project managing Oyu Creatives.',
  },
  photo: 'profile.jpg',
  photoAlt: 'Portrait of Deavan (Young)',
};