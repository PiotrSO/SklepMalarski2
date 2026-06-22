import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// 1. Import funkcji ze Storybloka
import { storyblokInit, apiPlugin } from "@storyblok/react";

// 2. Import Twoich komponentów (upewnij się, że ścieżki są poprawne!)
//import Teaser from "./components/Teaser";
import { Hero } from "./sections/Hero";

// 3. Konfiguracja Storybloka i rejestracja komponentów
storyblokInit({
  // WAŻNE: Podmień ten tekst na Twój prawdziwy token "Preview" z panelu Storyblok (Settings -> Access Tokens)
  accessToken: "J2ir8tn7RPJSkT2pYqGGnwtt",
  use: [apiPlugin],
  components: {
    // teaser: Teaser,
    hero: Hero, // Tutaj mówimy: "Klocek o nazwie 'hero' w Storybloku to nasz komponent Hero z Reacta"
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)