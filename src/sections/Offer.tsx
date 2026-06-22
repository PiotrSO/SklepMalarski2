import React from 'react';
import { SectionWrapper } from '../layout/SectionWrapper';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { offerCategories } from '../data/offer';
import { ArrowRight } from 'lucide-react';

export const Offer: React.FC = () => {
  return (
    <SectionWrapper id="oferta">
      <SectionHeading 
        title="Nasza Oferta" 
        subtitle="Zapewniamy kompletne wyposażenie dla każdej techniki malarskiej. Wybierz kategorię, aby zobaczyć pełny asortyment." 
      />
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {offerCategories.map((category) => {
          const Icon = category.icon;
          return (
            <Card key={category.id} hoverable className="group overflow-hidden flex flex-col h-full border-none shadow-md bg-white">
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={category.image} 
                  alt={category.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center text-white">
                  <Icon className="w-6 h-6" />
                </div>
              </div>
              <CardHeader className="pb-2">
                <CardTitle className="text-xl">{category.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow flex flex-col justify-between">
                <div>
                  <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                    {category.description}
                  </p>
                  <ul className="space-y-1.5 mb-6">
                    {category.items.map((item, idx) => (
                      <li key={idx} className="text-sm text-slate-500 flex items-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/40 mr-2" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <a href="#kontakt" className="inline-flex items-center text-sm font-semibold text-primary group-hover:text-primary-dark transition-colors mt-auto">
                  Zapytaj o dostępność <ArrowRight className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </SectionWrapper>
  );
};
