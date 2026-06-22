import React from 'react';
import { Button } from '../components/ui/Button';
import { storyblokEditable } from '@storyblok/react';

interface HeroProps {
  blok?: any;
}

export const Hero: React.FC<HeroProps> = ({ blok }) => {
  // If Storyblok content is available, use it; otherwise fallback to default content
  const subtitle = blok?.subtitle || "Dostarczamy najwyższej jakości materiały dla artystów i pasjonatów od ponad dekady. Wybierz sprawdzone marki.";
  const ctaText = blok?.ctaText || "Sprawdź ofertę";
  const contactText = blok?.contactText || "Skontaktuj się";

  const editableProps = blok ? storyblokEditable(blok) : {};

  return (
    <section 
      id="hero" 
      {...editableProps} 
      className="relative min-h-[90vh] lg:min-h-screen flex items-center justify-center pt-24 pb-16 bg-slate-900 text-white overflow-hidden"
    >
      {/* Decorative gradient blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full mix-blend-screen filter blur-3xl opacity-50 animate-pulse pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-teal/20 rounded-full mix-blend-screen filter blur-3xl opacity-40 animate-pulse pointer-events-none" />

      {/* Main visual canvas background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=2080&auto=format&fit=crop"
          alt="Artistic paint texture" 
          className="w-full h-full object-cover opacity-15 filter grayscale-[20%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/70 to-slate-950" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-5xl">
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm font-medium mb-6">
          <span className="w-2 h-2 rounded-full bg-accent-teal animate-ping" />
          Twój partner w sztuce i kreatywności
        </span>
        
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight mb-8 font-heading leading-tight">
          Twórz bez ograniczeń ze <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent-teal to-accent-crimson">
            Sztuką Malowania
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed">
          {subtitle}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg"
            onClick={() => document.querySelector('#oferta')?.scrollIntoView({ behavior: 'smooth' })}
            className="w-full sm:w-auto shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform duration-200"
          >
            {ctaText}
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="w-full sm:w-auto text-white border-white/20 hover:bg-white/10 hover:border-white/40 hover:scale-[1.02] transition-all duration-200"
            onClick={() => document.querySelector('#kontakt')?.scrollIntoView({ behavior: 'smooth' })}
          >
            {contactText}
          </Button>
        </div>
      </div>
    </section>
  );
};