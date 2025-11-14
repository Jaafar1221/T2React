import React from 'react';
import { Link } from 'react-router-dom';

export interface LogoProps {
  businessName: string;
  logo?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Logo Atom Component
 *
 * Displays business logo or name.
 */
const Logo: React.FC<LogoProps> = ({ businessName, logo, size = 'md', className = '' }) => {
  const sizeStyles = {
    sm: 'h-8',
    md: 'h-10',
    lg: 'h-12',
  };

  return (
    <Link to="/" className={`flex items-center ${className}`}>
      {logo ? (
        <img src={logo} alt={businessName} className={`${sizeStyles[size]} w-auto`} />
      ) : (
        <span className="font-display font-bold text-2xl text-secondary-900">{businessName}</span>
      )}
    </Link>
  );
};

export default Logo;
