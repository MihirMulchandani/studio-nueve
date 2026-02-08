import React from 'react';
import { SERVICES_DATA, WHATSAPP_LINK } from '../constants';
import Button from '../components/Button';

const Services: React.FC = () => {
  return (
    <div className="bg-nueve-bg dark:bg-nueve-dark-bg min-h-screen transition-colors">
      
      {/* Page Header */}
      <div className="pt-12 pb-16 px-4 text-center">
        <h1 className="font-serif text-4xl md:text-6xl text-nueve-text dark:text-nueve-dark-text mb-4">Service Menu</h1>
        <p className="text-nueve-secondary dark:text-nueve-dark-secondary max-w-lg mx-auto">
          Expertly crafted treatments designed to enhance your natural beauty.
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-4 pb-24 space-y-16">
        {SERVICES_DATA.map((category) => (
          <div key={category.title} className="animate-fade-in-up">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-white dark:bg-nueve-dark-surface shadow-sm rounded-full text-nueve-accent">
                <category.icon size={24} />
              </div>
              <h2 className="font-serif text-3xl text-nueve-text dark:text-nueve-dark-text">{category.title}</h2>
            </div>

            <div className="bg-white dark:bg-nueve-dark-surface rounded-none shadow-sm border border-nueve-secondary/10 dark:border-nueve-dark-border overflow-hidden">
              {category.items.map((item, index) => (
                <div 
                  key={item.name} 
                  className={`p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors ${
                    index !== category.items.length - 1 ? 'border-b border-gray-100 dark:border-gray-800' : ''
                  }`}
                >
                  <div>
                    <h3 className="font-medium text-lg text-nueve-text dark:text-nueve-dark-text">{item.name}</h3>
                    {item.description && (
                      <p className="text-sm text-nueve-secondary dark:text-nueve-dark-secondary mt-1">{item.description}</p>
                    )}
                  </div>
                  <div className="text-nueve-text dark:text-nueve-dark-text font-serif text-xl whitespace-nowrap">
                    {item.price}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="text-center pt-8">
          <p className="text-nueve-secondary dark:text-nueve-dark-secondary mb-6 text-sm">
            Prices are indicative and may vary based on hair length and density.
          </p>
          <Button href={WHATSAPP_LINK} variant="primary">
            Book Consultation
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Services;