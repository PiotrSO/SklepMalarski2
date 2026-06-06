import React from 'react';
import { Button } from '../components/ui/Button';
import { ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Graphic/Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=2000&auto=format&fit=crop" 
          alt="Art supplies background" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/50 mix-blend-multiply" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-white mb-6 backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-accent-crimson mr-2"></span>
            Twój profesjonalny sklep malarski
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading text-white leading-tight mb-6">
            Uwolnij swoją <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-teal to-accent-crimson">
              kreatywność
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-200 mb-10 max-w-2xl leading-relaxed">
            Najwyższej jakości farby, pędzle i podobrazia dla artystów i pasjonatów. 
            Wyposaż swoją pracownię w profesjonalne materiały, które pozwolą Ci przenieść 
            każdą wizję na płótno.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" onClick={() => document.querySelector('#oferta')?.scrollIntoView({ behavior: 'smooth' })}>
              Odkryj ofertę
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10" onClick={() => document.querySelector('#o-nas')?.scrollIntoView({ behavior: 'smooth' })}>
              Dowiedz się więcej
            </Button>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center animate-bounce cursor-pointer text-white/70 hover:text-white"
        onClick={() => document.querySelector('#o-nas')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="text-xs uppercase tracking-widest mb-2 font-medium">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
      </div>
    </section>
  );
};
