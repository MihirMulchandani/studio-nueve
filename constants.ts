import { Scissors, Sparkles, User, Instagram, Phone, MapPin } from 'lucide-react';
import { NavLink, ServiceCategory, ContactInfo } from './types';

// IMPORTANT: This exact filename is required by the prompt
export const LOGO_FILENAME = "./ChatGPT Image Feb 8, 2026, 06_33_41 PM.png";

export const CONTACT_INFO: ContactInfo = {
  phone: "919638808069", // WhatsApp format
  displayPhone: "+91 9638808069",
  address: "Studio Nueve, Sindhu Bhavan Road, Bodakdev, Ahmedabad, Gujarat 380054",
  email: "hello@studionueve.in",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.697915724384!2d72.507238314968!3d23.03481238494685!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e8352e403437b%3A0xdc9d4dae36889f84!2sSindhu%20Bhavan%20Marg%2C%20Ahmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1645523456789!5m2!1sen!2sin"
};

export const NAV_LINKS: NavLink[] = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'About', path: '/about' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
];

export const SERVICES_DATA: ServiceCategory[] = [
  {
    title: "Hair",
    icon: Scissors,
    items: [
      { name: "Haircut & Styling", price: "₹850", description: "Includes wash, cut, and finish." },
      { name: "Hair Spa", price: "₹1,500", description: "Deep conditioning treatment for healthy shine." },
      { name: "Root Touch Up", price: "₹2,200", description: "Premium ammonia-free color." },
      { name: "Global Colour", price: "₹4,500", description: "Full head coverage with premium brands." },
      { name: "Highlights / Balayage", price: "₹6,500", description: "Customized placement for natural depth." },
      { name: "Keratin Treatment", price: "₹7,000", description: "Long-lasting frizz reduction." },
    ]
  },
  {
    title: "Skin",
    icon: Sparkles,
    items: [
      { name: "Express Clean-Up", price: "₹1,200", description: "Quick refresh for tired skin." },
      { name: "Hydrating Facial", price: "₹2,500", description: "Deep moisture for a radiant glow." },
      { name: "Brightening Detan", price: "₹800", description: "Removes tan and evens skin tone." },
      { name: "Anti-Ageing Ritual", price: "₹3,500", description: "Firming treatment with premium serums." },
    ]
  },
  {
    title: "Grooming",
    icon: User,
    items: [
      { name: "Beard Trim & Shape", price: "₹450", description: "Precision sculpting with hot towel." },
      { name: "Traditional Shave", price: "₹550", description: "Classic straight razor shave." },
      { name: "Eyebrow Threading", price: "₹150", description: "Clean definition." },
      { name: "Face Waxing", price: "₹600", description: "Gentle hair removal." },
    ]
  }
];

export const WHATSAPP_LINK = `https://wa.me/${CONTACT_INFO.phone}?text=Hi%20Studio%20Nueve,%20I'd%20like%20to%20book%20an%20appointment.`;
export const CALL_LINK = `tel:${CONTACT_INFO.displayPhone}`;
