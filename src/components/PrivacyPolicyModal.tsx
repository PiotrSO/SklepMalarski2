import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { Button } from './ui/Button';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({ isOpen, onClose }) => {
  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300 animate-in fade-in"
        onClick={onClose}
      />
      
      {/* Modal Container */}
      <div className="relative bg-white rounded-2xl w-full max-w-2xl max-h-[80vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 z-10 border border-slate-100">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h3 className="text-xl font-bold font-heading text-slate-900">
            Polityka Prywatności
          </h3>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 transition-colors p-1.5 rounded-lg hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primary/20"
            aria-label="Zamknij"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-sm text-slate-600 leading-relaxed font-sans scrollbar-thin scrollbar-thumb-slate-200">
          <section className="space-y-2">
            <h4 className="font-bold text-slate-800 text-base font-heading">1. Informacje Ogólne</h4>
            <p>
              Niniejsza Polityka Prywatności określa zasady przetwarzania i ochrony danych osobowych oraz plików cookies użytkowników odwiedzających nasz sklep malarski "Sztuka Malowania".
            </p>
          </section>

          <section className="space-y-2">
            <h4 className="font-bold text-slate-800 text-base font-heading">2. Pliki Cookies (Ciasteczka)</h4>
            <p>
              Pliki cookies to małe pliki tekstowe zapisywane na Twoim urządzeniu. Używamy ich w celu usprawnienia działania serwisu, dostosowania treści do Twoich potrzeb oraz analizowania ruchu na stronie (statystyki).
            </p>
            <ul className="list-disc pl-5 space-y-1 text-slate-500">
              <li><strong>Niezbędne pliki cookies:</strong> Wymagane do prawidłowego działania podstawowych funkcji serwisu.</li>
              <li><strong>Pliki analityczne:</strong> Pomagają nam zrozumieć, jak użytkownicy wchodzą w interakcję ze stroną, co pozwala nam ulepszać jej strukturę i zawartość.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h4 className="font-bold text-slate-800 text-base font-heading">3. Zarządzanie Plikami Cookies</h4>
            <p>
              W każdej chwili możesz zmienić ustawienia dotyczące plików cookies w swojej przeglądarce internetowej lub całkowicie je zablokować. Należy pamiętać, że ograniczenie plików cookies może wpłynąć na niektóre funkcjonalności witryny.
            </p>
          </section>

          <section className="space-y-2">
            <h4 className="font-bold text-slate-800 text-base font-heading">4. Ochrona Danych Osobowych</h4>
            <p>
              Dokładamy wszelkich starań, aby Twoje dane były bezpieczne. Nie sprzedajemy ani nie udostępniamy zebranych informacji podmiotom trzecim do celów marketingowych. Administratorem danych jest Sklep "Sztuka Malowania".
            </p>
          </section>

          <section className="space-y-2">
            <h4 className="font-bold text-slate-800 text-base font-heading">5. Kontakt</h4>
            <p>
              W razie jakichkolwiek pytań lub wątpliwości dotyczących niniejszej polityki prywatności, prosimy o kontakt pod adresem e-mail: <a href="mailto:kontakt@saturdev.pl" className="text-primary hover:underline font-medium">kontakt@saturdev.pl</a>.
            </p>
          </section>
        </div>
        
        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end">
          <Button 
            onClick={onClose} 
            variant="primary"
            size="sm"
          >
            Zamknij
          </Button>
        </div>

      </div>
    </div>
  );
};
