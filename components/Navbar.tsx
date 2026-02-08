import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { NAV_LINKS, LOGO_FILENAME } from '../constants';

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ darkMode, toggleDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed w-full z-50 top-0 bg-nueve-bg/90 dark:bg-nueve-dark-bg/95 backdrop-blur-md border-b border-nueve-secondary/10 dark:border-nueve-dark-border transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          
          {/* Logo Section */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-3 group" onClick={() => setIsOpen(false)}>
            <div className="relative overflow-hidden w-auto h-8 md:h-10 flex items-center justify-center">
              {/* Using the image as requested. If image fails to load, Alt text displays properly. */}
              <img 
                src={LOGO_FILENAME} 
                alt="Studio Nueve Logo" 
                className="h-full w-auto object-contain dark:invert-[0.1] dark:brightness-105 transition-all duration-300"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium tracking-wide transition-colors duration-200 ${
                  isActive(link.path)
                    ? 'text-nueve-accent dark:text-nueve-accent'
                    : 'text-nueve-text hover:text-nueve-accent dark:text-nueve-dark-text dark:hover:text-nueve-accent'
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            {/* Theme Toggle Desktop */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-nueve-dark-surface transition-colors text-nueve-text dark:text-nueve-dark-text"
              aria-label="Toggle Dark Mode"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-nueve-dark-surface transition-colors text-nueve-text dark:text-nueve-dark-text"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              onClick={toggleMenu}
              className="text-nueve-text dark:text-nueve-dark-text hover:text-nueve-accent transition-colors"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-nueve-bg dark:bg-nueve-dark-bg z-40 transform transition-transform duration-300 ease-in-out md:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } top-16`}
      >
        <div className="flex flex-col items-center justify-center h-full space-y-8 pb-20">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={toggleMenu}
              className={`text-2xl font-serif font-medium ${
                isActive(link.path)
                  ? 'text-nueve-accent'
                  : 'text-nueve-text dark:text-nueve-dark-text'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;