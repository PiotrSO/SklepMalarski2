
import { Navbar } from './layout/Navbar';
import { Footer } from './layout/Footer';
import { Hero } from './sections/Hero';
import { AboutUs } from './sections/AboutUs';
import { Offer } from './sections/Offer';
import { Pricing } from './sections/Pricing';
import { WhyUs } from './sections/WhyUs';
import { KnowledgeBase } from './sections/KnowledgeBase';
import { Contact } from './sections/Contact';

function App() {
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

      <Footer />
    </div>
  );
}

export default App;
