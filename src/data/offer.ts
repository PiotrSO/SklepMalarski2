import { Paintbrush, Palette, Grid, Frame } from 'lucide-react';

export const offerCategories = [
  {
    id: 'farby',
    title: 'Farby',
    description: 'Najwyższej jakości akryle, farby olejne i akwarele dla każdego poziomu zaawansowania.',
    icon: Palette,
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=2071&auto=format&fit=crop',
    items: ['Akryle', 'Olejne', 'Akwarele', 'Gwasze'],
  },
  {
    id: 'pedzle',
    title: 'Pędzle i Narzędzia',
    description: 'Szeroki wybór pędzli naturalnych i syntetycznych, szpachle i narzędzia rzeźbiarskie.',
    icon: Paintbrush,
    image: 'https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?q=80&w=1974&auto=format&fit=crop',
    items: ['Pędzle szczecinowe', 'Pędzle syntetyczne', 'Szpachelki', 'Gąbki'],
  },
  {
    id: 'podobrazia',
    title: 'Podobrazia i Papiery',
    description: 'Gotowe płótna lniane i bawełniane, bloki rysunkowe i profesjonalne papiery do akwareli.',
    icon: Grid,
    image: 'https://images.unsplash.com/photo-1601297183314-871d37805175?q=80&w=2070&auto=format&fit=crop',
    items: ['Płótna bawełniane', 'Płótna lniane', 'Papiery 300g', 'Szkicowniki'],
  },
  {
    id: 'akcesoria',
    title: 'Akcesoria',
    description: 'Stabilne sztalugi, palety, media malarskie, werniksy i teczki na prace.',
    icon: Frame,
    image: 'https://images.unsplash.com/photo-1502758711822-263a2307137f?q=80&w=2000&auto=format&fit=crop',
    items: ['Sztalugi plenerowe', 'Palety drewniane', 'Werniksy', 'Rozpuszczalniki'],
  },
];
