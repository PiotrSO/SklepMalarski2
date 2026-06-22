import React from 'react';
import { Palette } from 'lucide-react';
import { cn } from '../../utils/cn';

interface LogoProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Logo: React.FC<LogoProps> = ({ className, ...props }) => {
  return (
    <div className={cn("flex items-center gap-2 text-primary", className)} {...props}>
      <Palette className="w-8 h-8 text-accent-crimson" strokeWidth={2.5} />
      <span className="font-heading font-bold text-2xl tracking-tight flex items-center">
        Sztuka<span className="text-accent-teal">Malowania</span>
      </span>
    </div>
  );
};
