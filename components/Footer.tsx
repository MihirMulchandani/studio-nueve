import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Instagram, Facebook } from 'lucide-react';
import { CONTACT_INFO, LOGO_FILENAME } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-nueve-dark-surface pt-16 pb-8 border-t border-nueve-secondary/10 dark:border-nueve-dark-border transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand Column */}
          <div className="flex flex-col items-center md:items-start space-y-4">
             <div className="h-12 w-auto">
               <img 
                 src={LOGO_FILENAME} 
                 alt="Studio Nueve" 
                 className="h-full w-auto object-contain dark:invert-[0.1] dark:brightness-105"
               />
             </div>
            <p className="text-nueve-secondary dark:text-nueve-dark-secondary text-center md:text-left text-sm max-w-xs">
              Redefining the salon experience with modern elegance and expert care.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center md:items-start space-y-4">
            <h3 className="font-serif text-lg text-nueve-text dark:text-nueve-dark-text">Explore</h3>
            <div className="flex flex-col space-y-2 text-center md:text-left">
              <Link to="/services" className="text-nueve-secondary dark:text-nueve-dark-secondary hover:text-nueve-accent text-sm">Services Menu</Link>
              <Link to="/gallery" className="text-nueve-secondary dark:text-nueve-dark-secondary hover:text-nueve-accent text-sm">Our Work</Link>
              <Link to="/about" className="text-nueve-secondary dark:text-nueve-dark-secondary hover:text-nueve-accent text-sm">Our Story</Link>
              <Link to="/contact" className="text-nueve-secondary dark:text-nueve-dark-secondary hover:text-nueve-accent text-sm">Book Appointment</Link>
            </div>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-center md:items-start space-y-4">
            <h3 className="font-serif text-lg text-nueve-text dark:text-nueve-dark-text">Visit Us</h3>
            <div className="flex flex-col space-y-3 items-center md:items-start">
              <a href={`tel:${CONTACT_INFO.displayPhone}`} className="flex items-center gap-2 text-nueve-secondary dark:text-nueve-dark-secondary hover:text-nueve-accent text-sm">
                <Phone size={16} />
                <span>{CONTACT_INFO.displayPhone}</span>
              </a>
              <div className="flex items-start gap-2 text-nueve-secondary dark:text-nueve-dark-secondary text-sm text-center md:text-left max-w-xs">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span>{CONTACT_INFO.address}</span>
              </div>
              <div className="flex gap-4 mt-2">
                <a href="#" className="text-nueve-secondary hover:text-nueve-accent transition-colors"><Instagram size={20} /></a>
                <a href="#" className="text-nueve-secondary hover:text-nueve-accent transition-colors"><Facebook size={20} /></a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-nueve-secondary/10 dark:border-nueve-dark-border pt-8 flex flex-col items-center gap-2">
          <p className="text-xs text-nueve-secondary/60 dark:text-nueve-dark-secondary/60 text-center">
            &copy; {new Date().getFullYear()} Studio Nueve. All rights reserved.
          </p>
          <p className="text-[10px] text-nueve-secondary/40 dark:text-nueve-dark-secondary/40 text-center max-w-md">
            DISCLAIMER: This is a demo website created for portfolio purposes. Studio Nueve is an imaginary salon. Images and assets are for demonstration only.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;