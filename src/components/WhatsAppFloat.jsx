import { FaWhatsapp } from 'react-icons/fa6';
import { whatsappAppLink } from '../utils/contactLinks.js';
import './whatsappFloat.css';

// Floating shortcut on every page. Opens the WhatsApp app with a message ready.
export default function WhatsAppFloat() {
  return (
    <a
      className="whatsapp-float"
      href={whatsappAppLink()}
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
    >
      <FaWhatsapp size={28} color="#ffffff" />
    </a>
  );
}