import React from 'react';
import { Sparkles } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="bg-nueve-bg dark:bg-nueve-dark-bg min-h-screen transition-colors">
      
      {/* Hero Image */}
      <div className="w-full h-[50vh] relative overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?q=80&w=2000&auto=format&fit=crop" 
          alt="Studio Nueve Interior" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="font-serif text-5xl md:text-7xl text-white">Our Story</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-20">
        
        {/* Intro */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl text-nueve-text dark:text-nueve-dark-text mb-6">
            More than just a salon.
          </h2>
          <p className="text-lg text-nueve-secondary dark:text-nueve-dark-secondary leading-relaxed">
            Founded in 2024, Studio Nueve was born from a desire to bring a calm, design-centric approach to beauty in Ahmedabad. 
            We stripped away the noise to focus on what matters: technique, quality, and you.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <div className="order-2 md:order-1">
             <img 
               src="https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?q=80&w=800&auto=format&fit=crop" 
               alt="Stylist working" 
               className="w-full h-auto rounded-none shadow-lg"
             />
          </div>
          <div className="order-1 md:order-2">
            <h3 className="font-serif text-2xl text-nueve-text dark:text-nueve-dark-text mb-4">Expertise & Precision</h3>
            <p className="text-nueve-secondary dark:text-nueve-dark-secondary mb-4 leading-relaxed">
              Our team consists of senior stylists trained at top academies. We believe in continuous education, 
              staying ahead of global trends while adapting them to suit Indian hair textures and skin tones.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-nueve-text dark:text-nueve-dark-text text-sm">
                <Sparkles size={16} className="text-nueve-accent" /> Custom Color Blending
              </li>
              <li className="flex items-center gap-2 text-nueve-text dark:text-nueve-dark-text text-sm">
                <Sparkles size={16} className="text-nueve-accent" /> Precision Cutting
              </li>
              <li className="flex items-center gap-2 text-nueve-text dark:text-nueve-dark-text text-sm">
                <Sparkles size={16} className="text-nueve-accent" /> Dermatologically Safe Skin Care
              </li>
            </ul>
          </div>
        </div>

        {/* Philosophy */}
        <div className="bg-nueve-text dark:bg-nueve-dark-surface text-white p-8 md:p-12 text-center rounded-none">
          <h3 className="font-serif text-2xl mb-4">The Nueve Promise</h3>
          <p className="text-gray-300 max-w-2xl mx-auto">
            "We promise a judgment-free space where you can relax. We promise transparent pricing with no hidden costs. 
            And we promise to listen to you, ensuring you leave feeling like the best version of yourself."
          </p>
        </div>

      </div>
    </div>
  );
};

export default About;