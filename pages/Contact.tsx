import React from 'react';
import { CONTACT_INFO, WHATSAPP_LINK, CALL_LINK } from '../constants';
import Button from '../components/Button';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="bg-nueve-bg dark:bg-nueve-dark-bg min-h-screen transition-colors">
      
      <div className="pt-12 pb-10 px-4 text-center">
        <h1 className="font-serif text-4xl md:text-6xl text-nueve-text dark:text-nueve-dark-text mb-4">Visit Us</h1>
        <p className="text-nueve-secondary dark:text-nueve-dark-secondary">
          We look forward to welcoming you.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        
        {/* Info Column */}
        <div className="space-y-10">
          
          {/* Action Buttons */}
          <div className="flex flex-col gap-4">
            <Button href={WHATSAPP_LINK} variant="secondary" fullWidth className="h-14 text-lg">
              Chat on WhatsApp
            </Button>
            <Button href={CALL_LINK} variant="outline" fullWidth className="h-14 text-lg">
              Call {CONTACT_INFO.displayPhone}
            </Button>
          </div>

          {/* Details */}
          <div className="space-y-8 bg-white dark:bg-nueve-dark-surface p-8 border border-nueve-secondary/10 dark:border-nueve-dark-border">
             <div className="flex gap-4">
               <MapPin className="text-nueve-accent shrink-0 mt-1" />
               <div>
                 <h3 className="font-medium text-nueve-text dark:text-nueve-dark-text mb-1">Address</h3>
                 <p className="text-nueve-secondary dark:text-nueve-dark-secondary leading-relaxed">
                   {CONTACT_INFO.address}
                 </p>
               </div>
             </div>

             <div className="flex gap-4">
               <Clock className="text-nueve-accent shrink-0 mt-1" />
               <div>
                 <h3 className="font-medium text-nueve-text dark:text-nueve-dark-text mb-1">Hours</h3>
                 <div className="text-nueve-secondary dark:text-nueve-dark-secondary">
                   <p>Tue - Sun: 10:00 AM - 8:00 PM</p>
                   <p>Monday: Closed</p>
                 </div>
               </div>
             </div>

             <div className="flex gap-4">
               <Mail className="text-nueve-accent shrink-0 mt-1" />
               <div>
                 <h3 className="font-medium text-nueve-text dark:text-nueve-dark-text mb-1">Email</h3>
                 <p className="text-nueve-secondary dark:text-nueve-dark-secondary">
                   {CONTACT_INFO.email}
                 </p>
               </div>
             </div>
          </div>
        </div>

        {/* Map Column */}
        <div className="h-[400px] lg:h-auto min-h-[400px] bg-gray-200 dark:bg-gray-800 border border-nueve-secondary/10 dark:border-nueve-dark-border overflow-hidden">
          <iframe 
            src={CONTACT_INFO.mapEmbedUrl}
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy" 
            title="Studio Nueve Location"
            className="w-full h-full grayscale hover:grayscale-0 transition-all duration-500"
          ></iframe>
        </div>

      </div>
    </div>
  );
};

export default Contact;