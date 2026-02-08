import React from 'react';
import { Link } from 'react-router-dom';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'white';
  to?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  to, 
  href, 
  onClick, 
  className = '',
  fullWidth = false
}) => {
  const baseStyles = "inline-flex items-center justify-center px-6 py-3 rounded-none font-medium transition-all duration-300 tracking-wide text-sm md:text-base";
  
  const variants = {
    primary: "bg-nueve-text text-white hover:bg-nueve-accent hover:text-white dark:bg-nueve-accent dark:text-nueve-text dark:hover:bg-white",
    secondary: "bg-nueve-accent text-white hover:bg-nueve-text",
    outline: "border border-nueve-text text-nueve-text hover:bg-nueve-text hover:text-white dark:border-nueve-dark-text dark:text-nueve-dark-text dark:hover:bg-white dark:hover:text-nueve-text",
    white: "bg-white text-nueve-text hover:bg-gray-100"
  };

  const widthClass = fullWidth ? "w-full" : "";
  const combinedClasses = `${baseStyles} ${variants[variant]} ${widthClass} ${className}`;

  if (to) {
    return (
      <Link to={to} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={combinedClasses}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={combinedClasses}>
      {children}
    </button>
  );
};

export default Button;