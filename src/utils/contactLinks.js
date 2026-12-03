import { siteConfig } from '../data/siteConfig.js';

const { email, phoneDigits, messages } = siteConfig;

export const isMobileDevice = () =>
  typeof navigator !== 'undefined' &&
  /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);

// Opens the WhatsApp APP directly (not WhatsApp Web) with the message ready.
export const whatsappAppLink = (text = messages.whatsapp) =>
  `whatsapp://send?phone=${phoneDigits}&text=${encodeURIComponent(text)}`;

// Fallback that WhatsApp's own site redirects to the app or web.
export const whatsappWebLink = (text = messages.whatsapp) =>
  `https://wa.me/${phoneDigits}?text=${encodeURIComponent(text)}`;

// Phones: mailto opens the Gmail app when it is the default mail app.
// Computers: opens a Gmail compose window with the message already written.
export const gmailLink = () => {
  const subject = encodeURIComponent(messages.emailSubject);
  const body = encodeURIComponent(messages.emailBody);
  if (isMobileDevice()) return `mailto:${email}?subject=${subject}&body=${body}`;
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${subject}&body=${body}`;
};

export const mailtoLink = () =>
  `mailto:${email}?subject=${encodeURIComponent(messages.emailSubject)}&body=${encodeURIComponent(messages.emailBody)}`;