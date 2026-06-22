import React from 'react';
import { SectionWrapper } from '../layout/SectionWrapper';
import { SectionHeading } from '../components/ui/SectionHeading';
import { whyUsReasons } from '../data/why-us';

export const WhyUs: React.FC = () => {
  return (
    <SectionWrapper id="dlaczego-my" className="bg-slate-900 text-white relative overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/20 to-transparent mix-blend-overlay pointer-events-none" />
      <div className="absolute -bottom-1/2 -left-1/4 w-3/4 h-[150%] bg-gradient-to-tr from-accent-teal/10 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative z-10">
        <SectionHeading 
          title="Dlaczego warto nas wybrać?" 
          subtitle="Poznaj powody, dla których zaufały nam setki artystów i pracowni w całej Polsce." 
          className="[&>h2]:text-white [&>p]:text-slate-300"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {whyUsReasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <div key={reason.id} className="flex flex-col items-center text-center p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent-teal flex items-center justify-center text-white mb-6 shadow-lg shadow-primary/20">
                  <Icon className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold mb-3 font-heading">{reason.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
};
