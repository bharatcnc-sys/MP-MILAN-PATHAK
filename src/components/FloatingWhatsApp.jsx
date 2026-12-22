import { MessageCircle } from 'lucide-react';
import { BRAND } from '../data/siteData';

export default function FloatingWhatsApp() {
  return (
    <a
      href={BRAND.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      className="whatsapp-float"
      aria-label="Chat on WhatsApp with Milan Pathak"
    >
      <MessageCircle size={22} />
      <span>WhatsApp Us</span>
    </a>
  );
}
