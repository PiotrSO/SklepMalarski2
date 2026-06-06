import React from 'react';
import { cn } from '../../utils/cn';

interface SectionHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
}

export const SectionHeading = React.forwardRef<HTMLDivElement, SectionHeadingProps>(
  ({ className, title, subtitle, align = 'center', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'flex flex-col space-y-4 mb-12',
          {
            'items-start text-left': align === 'left',
            'items-center text-center': align === 'center',
            'items-end text-right': align === 'right',
          },
          className
        )}
        {...props}
      >
        <h2 className="text-3xl md:text-5xl font-bold font-heading text-slate-900">
          {title}
        </h2>
        {subtitle && (
          <p className="max-w-[700px] text-lg text-slate-600">
            {subtitle}
          </p>
        )}
      </div>
    );
  }
);

SectionHeading.displayName = 'SectionHeading';
