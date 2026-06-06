import React from 'react';
import { Logo } from '../components/icons/Logo';
import { MessageCircle, Camera, Send } from 'lucide-react';

interface FooterProps {
  onOpenPrivacy?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacy }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16 border-t border-slate-800">
      <div className="container mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        <div className="flex flex-col gap-6">
          <Logo className="text-white [&_span]:text-white [&_svg]:text-accent-crimson" />
          <p className="text-sm text-slate-400">
            Twój profesjonalny partner w twórczości. Dostarczamy najwyższej jakości materiały dla artystów i pasjonatów od ponad dekady.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-slate-400 hover:text-white transition-colors" aria-label="Facebook">
              <MessageCircle className="w-5 h-5" />
            </a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors" aria-label="Instagram">
              <Camera className="w-5 h-5" />
            </a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors" aria-label="Twitter">
              <Send className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Szybkie linki</h4>
          <ul className="flex flex-col gap-3 text-sm">
            <li><a href="#o-nas" className="hover:text-primary transition-colors">O nas</a></li>
            <li><a href="#oferta" className="hover:text-primary transition-colors">Sklep / Oferta</a></li>
            <li><a href="#cennik" className="hover:text-primary transition-colors">Cennik pakietów</a></li>
            <li><a href="#baza-wiedzy" className="hover:text-primary transition-colors">Baza wiedzy</a></li>
            <li><a href="#kontakt" className="hover:text-primary transition-colors">Kontakt</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Regulaminy</h4>
          <ul className="flex flex-col gap-3 text-sm">
            <li>
              <button 
                onClick={onOpenPrivacy}
                className="hover:text-primary transition-colors cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-primary/20 rounded"
              >
                Polityka prywatności
              </button>
            </li>
            <li><a href="#" className="hover:text-primary transition-colors">Regulamin sklepu</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Zwroty i reklamacje</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Koszty dostawy</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Kontakt</h4>
          <address className="not-italic flex flex-col gap-3 text-sm">
            <p>Sklep "Sztuka Malowania"</p>
            <p>ul. Artystyczna 14/2</p>
            <p>00-001 Warszawa</p>
            <p className="mt-2 text-white">
              <a href="mailto:kontakt@saturdev.pl" className="hover:text-primary transition-colors">
                kontakt@saturdev.pl
              </a>
            </p>
            <p className="text-white">
              <a href="tel:+48123456789" className="hover:text-primary transition-colors">
                +48 123 456 789
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500">
        <p>&copy; {new Date().getFullYear()} Sztuka Malowania. Wszelkie prawa zastrzeżone.</p>
        <p className="mt-2 md:mt-0">Realizacja: <a href="https://saturdev.pl" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors">Saturdev</a></p>
      </div>
    </footer>
  );
};
