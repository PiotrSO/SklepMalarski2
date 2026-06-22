import React from 'react';
import { cn } from '../utils/cn';

interface SectionWrapperProps extends React.HTMLAttributes<HTMLElement> {
  id: string;
  bgWhite?: boolean;
}

export const SectionWrapper = React.forwardRef<HTMLElement, SectionWrapperProps>(
  ({ id, bgWhite = false, className, children, ...props }, ref) => {
    return (
      <section
        id={id}
        ref={ref}
        className={cn(
          'py-20 md:py-32 w-full',
          bgWhite ? 'bg-white' : 'bg-slate-50',
          className
        )}
        {...props}
      >
        <div className="container mx-auto px-4 md:px-6">
          {children}
        </div>
      </section>
    );
  }
);

SectionWrapper.displayName = 'SectionWrapper';
