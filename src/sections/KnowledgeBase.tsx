import React from 'react';
import { SectionWrapper } from '../layout/SectionWrapper';
import { SectionHeading } from '../components/ui/SectionHeading';
import { knowledgeArticles } from '../data/knowledge';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

export const KnowledgeBase: React.FC = () => {
  return (
    <SectionWrapper id="baza-wiedzy">
      <SectionHeading 
        title="Baza Wiedzy" 
        subtitle="Odkryj porady, inspiracje i triki warsztatowe przygotowane przez naszych ekspertów." 
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {knowledgeArticles.map((article) => (
          <Card key={article.id} hoverable className="overflow-hidden flex flex-col group border-slate-200/60">
            <div className="relative h-56 overflow-hidden">
              <img 
                src={article.image} 
                alt={article.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-white/90 backdrop-blur-sm text-primary text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full">
                  {article.category}
                </span>
              </div>
            </div>
            
            <CardContent className="flex flex-col flex-grow p-6">
              <div className="flex items-center gap-4 text-xs text-slate-500 mb-4">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> {article.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {article.readTime} czytania
                </span>
              </div>
              
              <h3 className="text-xl font-bold font-heading text-slate-900 mb-3 group-hover:text-primary transition-colors">
                <a href={`#artykul-${article.id}`} className="focus:outline-none">
                  {article.title}
                </a>
              </h3>
              
              <p className="text-slate-600 text-sm mb-6 flex-grow">
                {article.excerpt}
              </p>
              
              <a href={`#artykul-${article.id}`} className="inline-flex items-center text-sm font-semibold text-accent-teal hover:text-accent-teal/80 transition-colors mt-auto">
                Czytaj dalej <ArrowRight className="ml-1 w-4 h-4" />
              </a>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-center">
        <Button variant="outline" size="lg">
          Zobacz wszystkie artykuły
        </Button>
      </div>
    </SectionWrapper>
  );
};
