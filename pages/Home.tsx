import React from 'react';
import { ArrowRight, Star, Clock, ShieldCheck } from 'lucide-react';
import Button from '../components/Button';
import { SERVICES_DATA, WHATSAPP_LINK, CALL_LINK } from '../constants';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="w-full">
      
      {/* Hero Section */}
      <section className="relative h-[85vh] md:h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?q=80&w=2000&auto=format&fit=crop" 
            alt="Salon Ambience" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30 dark:bg-black/50" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center text-white">
          <span className="block text-sm md:text-base tracking-[0.2em] uppercase mb-4 opacity-90 animate-fade-in-up">
            Ahmedabad • India
          </span>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl mb-6 leading-tight animate-fade-in-up delay-100">
            Studio Nueve
          </h1>
          <p className="text-lg md:text-xl font-light mb-10 max-w-xl mx-auto opacity-90 animate-fade-in-up delay-200">
            Modern Unisex Salon. Where expertise meets elegance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-300">
            <Button href={WHATSAPP_LINK} variant="secondary">
              Book via WhatsApp
            </Button>
            <Button href={CALL_LINK} variant="white">
              Call Now
            </Button>
          </div>
        </div>
      </section>

      {/* Brand Statement */}
      <section className="py-20 md:py-28 px-4 bg-nueve-bg dark:bg-nueve-dark-bg transition-colors">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-nueve-text dark:text-nueve-dark-text mb-6">
            Refined beauty for the modern individual.
          </h2>
          <p className="text-nueve-secondary dark:text-nueve-dark-secondary text-lg leading-relaxed">
            Located in the heart of Ahmedabad, Studio Nueve isn't just a salon—it's a sanctuary. 
            We blend international styling standards with warm Indian hospitality to create looks that are 
            authentically you.
          </p>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 px-4 bg-white dark:bg-nueve-dark-surface transition-colors">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-nueve-accent uppercase tracking-widest text-xs font-bold">Our Expertise</span>
              <h2 className="font-serif text-3xl md:text-4xl text-nueve-text dark:text-nueve-dark-text mt-2">Curated Services</h2>
            </div>
            <Link to="/services" className="hidden md:flex items-center gap-2 text-nueve-text dark:text-nueve-dark-text hover:text-nueve-accent transition-colors">
              View Menu <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES_DATA.map((category) => (
              <Link key={category.title} to="/services" className="group block">
                <div className="relative h-96 overflow-hidden bg-gray-100 dark:bg-gray-800">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10" />
                  <img 
                    src={
                      category.title === 'Hair' ? "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=800&auto=format&fit=crop" :
                      category.title === 'Skin' ? "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=800&auto=format&fit=crop" :
                      "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=800&auto=format&fit=crop"
                    }
                    alt={category.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute bottom-0 left-0 p-8 z-20">
                    <h3 className="text-white font-serif text-2xl mb-2">{category.title}</h3>
                    <span className="text-white/90 text-sm flex items-center gap-2 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      Explore <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Button to="/services" variant="outline" fullWidth>View Full Menu</Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 bg-nueve-bg dark:bg-nueve-dark-bg border-t border-nueve-secondary/10 dark:border-nueve-dark-border transition-colors">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center p-6">
              <div className="w-16 h-16 mx-auto bg-nueve-sage/20 rounded-full flex items-center justify-center text-nueve-sage mb-6">
                <Star size={28} />
              </div>
              <h3 className="font-serif text-xl mb-3 text-nueve-text dark:text-nueve-dark-text">Premium Experience</h3>
              <p className="text-nueve-secondary dark:text-nueve-dark-secondary text-sm leading-relaxed">
                We use only top-tier products like L'Oréal Professional, Kerastase, and Dermalogica to ensure the best results.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 mx-auto bg-nueve-accent/20 rounded-full flex items-center justify-center text-nueve-accent mb-6">
                <ShieldCheck size={28} />
              </div>
              <h3 className="font-serif text-xl mb-3 text-nueve-text dark:text-nueve-dark-text">Hygiene First</h3>
              <p className="text-nueve-secondary dark:text-nueve-dark-secondary text-sm leading-relaxed">
                Hospital-grade sterilization of tools and single-use kits for every client. Your safety is our priority.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 mx-auto bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 mb-6">
                <Clock size={28} />
              </div>
              <h3 className="font-serif text-xl mb-3 text-nueve-text dark:text-nueve-dark-text">Your Time Matters</h3>
              <p className="text-nueve-secondary dark:text-nueve-dark-secondary text-sm leading-relaxed">
                Efficient service without rushing. We respect your schedule while dedicating the time your style deserves.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 bg-nueve-text dark:bg-nueve-dark-surface text-white text-center transition-colors">
        <h2 className="font-serif text-3xl md:text-5xl mb-6">Ready for a transformation?</h2>
        <p className="text-gray-300 mb-10 max-w-lg mx-auto">
          Book your appointment today and experience the Studio Nueve difference.
        </p>
        <Button href={WHATSAPP_LINK} variant="secondary">
          Book Appointment
        </Button>
      </section>
    </div>
  );
};

export default Home;