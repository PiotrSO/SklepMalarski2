import { useState } from 'react';
import { Navbar } from './layout/Navbar';
import { Footer } from './layout/Footer';
import { Hero } from './sections/Hero';
import { AboutUs } from './sections/AboutUs';
import { Offer } from './sections/Offer';
import { Pricing } from './sections/Pricing';
import { WhyUs } from './sections/WhyUs';
import { KnowledgeBase } from './sections/KnowledgeBase';
import { Contact } from './sections/Contact';
import { CookieConsent } from './components/CookieConsent';
import { PrivacyPolicyModal } from './components/PrivacyPolicyModal';

function App() {
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      
      <main className="flex-grow">
        <Hero />
        <AboutUs />
        <Offer />
        <Pricing />
        <WhyUs />
        <KnowledgeBase />
        <Contact />
      </main>

      <Footer onOpenPrivacy={() => setIsPrivacyOpen(true)} />

      <CookieConsent onOpenPrivacy={() => setIsPrivacyOpen(true)} />
      
      <PrivacyPolicyModal 
        isOpen={isPrivacyOpen} 
        onClose={() => setIsPrivacyOpen(false)} 
      />
    </div>
  );
}

export default App;

