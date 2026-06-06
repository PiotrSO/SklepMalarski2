import React, { useState } from 'react';
import { SectionWrapper } from '../layout/SectionWrapper';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Input, Textarea } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    companyAddress: '',
    industry: '',
    message: '',
  });

  const [errors, setErrors] = useState<Partial<typeof formData>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when typing
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = () => {
    const newErrors: Partial<typeof formData> = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'Imię jest wymagane';
    if (!formData.lastName.trim()) newErrors.lastName = 'Nazwisko jest wymagane';
    if (!formData.phone.trim()) newErrors.phone = 'Telefon jest wymagany';
    if (!formData.email.trim()) {
      newErrors.email = 'E-mail jest wymagany';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Niepoprawny format e-mail';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      const subject = encodeURIComponent(`Zapytanie od: ${formData.firstName} ${formData.lastName}`);
      const body = encodeURIComponent(
        `Imię: ${formData.firstName}\n` +
        `Nazwisko: ${formData.lastName}\n` +
        `Telefon: ${formData.phone}\n` +
        `E-mail: ${formData.email}\n` +
        (formData.companyAddress ? `Adres firmy: ${formData.companyAddress}\n` : '') +
        (formData.industry ? `Branża: ${formData.industry}\n` : '') +
        `\nWiadomość:\n${formData.message}`
      );
      
      window.location.href = `mailto:kontakt@saturdev.pl?subject=${subject}&body=${body}`;
    }
  };

  return (
    <SectionWrapper id="kontakt" bgWhite>
      <div className="grid lg:grid-cols-2 gap-16">
        
        {/* Contact Info */}
        <div>
          <SectionHeading 
            title="Skontaktuj się z nami" 
            subtitle="Masz pytania dotyczące asortymentu? Potrzebujesz wyceny hurtowej? Napisz do nas lub odwiedź nasz sklep stacjonarny." 
            align="left"
          />

          <div className="space-y-8 mt-10">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">Sklep stacjonarny</h4>
                <p className="text-slate-600">ul. Artystyczna 14/2<br />00-001 Warszawa</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">Godziny otwarcia</h4>
                <p className="text-slate-600">Poniedziałek - Piątek: 10:00 - 18:00<br />Sobota: 10:00 - 14:00</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">Telefon</h4>
                <a href="tel:+48123456789" className="text-primary hover:underline font-medium">+48 123 456 789</a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">E-mail</h4>
                <a href="mailto:kontakt@saturdev.pl" className="text-primary hover:underline font-medium">kontakt@saturdev.pl</a>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="text-2xl font-bold font-heading text-slate-900 mb-6">Napisz wiadomość</h3>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <Input 
                label="Imię *" 
                name="firstName" 
                value={formData.firstName} 
                onChange={handleChange} 
                error={errors.firstName}
                placeholder="Jan"
              />
              <Input 
                label="Nazwisko *" 
                name="lastName" 
                value={formData.lastName} 
                onChange={handleChange} 
                error={errors.lastName}
                placeholder="Kowalski"
              />
            </div>
            
            <div className="grid sm:grid-cols-2 gap-5">
              <Input 
                label="Telefon kontaktowy *" 
                name="phone" 
                type="tel"
                value={formData.phone} 
                onChange={handleChange} 
                error={errors.phone}
                placeholder="+48 000 000 000"
              />
              <Input 
                label="E-mail *" 
                name="email" 
                type="email"
                value={formData.email} 
                onChange={handleChange} 
                error={errors.email}
                placeholder="jan@example.com"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <Input 
                label="Adres firmy (opcjonalnie)" 
                name="companyAddress" 
                value={formData.companyAddress} 
                onChange={handleChange}
                placeholder="ul. Przykładowa 1, Miasto"
              />
              <div className="w-full">
                <label htmlFor="industry" className="block text-sm font-medium text-slate-700 mb-1">
                  Branża (opcjonalnie)
                </label>
                <select
                  id="industry"
                  name="industry"
                  value={formData.industry}
                  onChange={handleChange}
                  className="flex h-11 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors"
                >
                  <option value="">Wybierz branżę...</option>
                  <option value="Szkolnictwo">Szkolnictwo / Edukacja</option>
                  <option value="Pracownia artystyczna">Pracownia artystyczna</option>
                  <option value="Hobby / Prywatnie">Hobby / Prywatnie</option>
                  <option value="Inne">Inne</option>
                </select>
              </div>
            </div>

            <Textarea 
              label="Treść wiadomości" 
              name="message" 
              value={formData.message} 
              onChange={handleChange}
              placeholder="W czym możemy pomóc?"
            />

            <Button type="submit" fullWidth size="lg" className="mt-2">
              Wyślij wiadomość
            </Button>
            <p className="text-xs text-slate-500 text-center mt-4">
              Pola oznaczone gwiazdką (*) są wymagane. Kliknięcie "Wyślij wiadomość" otworzy Twojego domyślnego klienta poczty (np. Outlook, Mail).
            </p>
          </form>
        </div>

      </div>
    </SectionWrapper>
  );
};
