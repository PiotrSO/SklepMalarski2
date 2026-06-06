import React from 'react';
import { SectionWrapper } from '../layout/SectionWrapper';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { pricingPackages } from '../data/pricing';
import { CheckCircle2 } from 'lucide-react';
import { cn } from '../utils/cn';

export const Pricing: React.FC = () => {
  return (
    <SectionWrapper id="cennik" bgWhite>
      <SectionHeading 
        title="Gotowe zestawy i cennik" 
        subtitle="Zaoszczędź czas i pieniądze, wybierając pakiety skomponowane przez naszych artystów." 
      />

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center mt-12">
        {pricingPackages.map((pkg) => (
          <Card 
            key={pkg.id} 
            className={cn(
              "relative flex flex-col h-full",
              pkg.highlighted 
                ? "border-primary shadow-xl shadow-primary/10 md:-translate-y-4 md:h-[calc(100%+32px)] ring-2 ring-primary ring-offset-2 z-10" 
                : "border-slate-200"
            )}
          >
            {pkg.highlighted && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <span className="bg-primary text-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full">
                  Bestseller
                </span>
              </div>
            )}
            
            <div className="p-8 pb-0 text-center">
              <p className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-2">{pkg.target}</p>
              <h3 className="text-2xl font-bold font-heading text-slate-900 mb-4">{pkg.name}</h3>
              <div className="flex items-baseline justify-center gap-1 mb-4">
                {pkg.price !== 'Wycena' && <span className="text-4xl font-extrabold text-slate-900">{pkg.price}</span>}
                {pkg.price === 'Wycena' && <span className="text-3xl font-extrabold text-slate-900">Wycena</span>}
                <span className="text-slate-500 font-medium">{pkg.currency}</span>
              </div>
              <p className="text-sm text-slate-600 mb-8 h-10">{pkg.description}</p>
            </div>

            <div className="flex-grow p-8 pt-0 flex flex-col justify-between bg-slate-50/50 rounded-b-2xl border-t border-slate-100">
              <ul className="space-y-4 mb-8 mt-6">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start text-sm text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-accent-teal mr-3 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Button 
                variant={pkg.highlighted ? 'primary' : 'outline'} 
                fullWidth
                size="lg"
                onClick={() => document.querySelector('#kontakt')?.scrollIntoView({ behavior: 'smooth' })}
              >
                {pkg.buttonText}
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
};
