import React from 'react';
import { Link } from 'react-router-dom';

interface MagneticLinkProps {
  to: string;
  className?: string;
  children: React.ReactNode;
}

export function MagneticLink({ to, className = '', children }: MagneticLinkProps) {
  return (
    <Link to={to} className={`luxury-cta ${className}`.trim()}>
      {children}
    </Link>
  );
}
