import React from 'react';
import { SectionWrapper } from '../layout/SectionWrapper';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Heart, Award } from 'lucide-react';

export const AboutUs: React.FC = () => {
  return (
    <SectionWrapper id="o-nas" bgWhite>
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Images grid */}
        <div className="relative">
          <div className="grid grid-cols-2 gap-4">
            <img 
              src="https://images.unsplash.com/photo-1599059021750-82716ae2b661?q=80&w=2070&auto=format&fit=crop" 
              alt="Artist working in studio" 
              className="rounded-2xl w-full h-[300px] object-cover mt-12 shadow-lg"
            />
            <img 
              src="https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?q=80&w=2020&auto=format&fit=crop" 
              alt="Paints and brushes" 
              className="rounded-2xl w-full h-[300px] object-cover shadow-lg"
            />
          </div>
          {/* Decorative element */}
          <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-pulse" />
          <div className="absolute -top-6 -right-6 w-32 h-32 bg-accent-crimson rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-pulse" />
        </div>

        {/* Content */}
        <div>
          <SectionHeading 
            title="O nas" 
            subtitle="Nasza misja to wspieranie Twojej twórczości." 
            align="left" 
            className="mb-8"
          />
          
          <div className="space-y-6 text-slate-600 text-lg">
            <p>
              "Sztuka Malowania" powstała z prawdziwej pasji do tworzenia. Od 2012 roku zaopatrujemy
              profesjonalnych artystów, studentów ASP oraz początkujących hobbystów w najwyższej klasy
              materiały plastyczne.
            </p>
            <p>
              Wiemy, jak ważny jest odpowiedni dobór narzędzi, dlatego nasz zespół składa się wyłącznie
              z praktykujących twórców. Jesteśmy tu nie tylko po to, by sprzedawać, ale przede wszystkim
              doradzać i inspirować. Wspieramy lokalnych artystów i organizujemy cykliczne warsztaty w naszej pracowni.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 mt-10">
            <div className="flex gap-4">
              <div className="flex-shrink-0 mt-1">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Heart className="w-5 h-5" />
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">Pasja do sztuki</h4>
                <p className="text-sm text-slate-600">Rozumiemy Twoje potrzeby, bo sztuka to też nasze życie.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 mt-1">
                <div className="w-10 h-10 rounded-full bg-accent-teal/10 flex items-center justify-center text-accent-teal">
                  <Award className="w-5 h-5" />
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">Gwarancja jakości</h4>
                <p className="text-sm text-slate-600">Oferujemy tylko sprawdzone marki i trwałe materiały.</p>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </SectionWrapper>
  );
};
