export const pricingPackages = [
  {
    id: 'amator',
    name: 'Zestaw Startowy',
    target: 'Dla Amatorów',
    price: '149',
    currency: 'zł',
    description: 'Idealny na początek artystycznej przygody z malarstwem akrylowym.',
    features: [
      'Zestaw 12 farb akrylowych (20ml)',
      '3 podstawowe pędzle syntetyczne',
      'Podobrazie bawełniane 30x40cm',
      'Plastikowa paleta do mieszania',
      'Poradnik "Pierwsze kroki w malarstwie"'
    ],
    highlighted: false,
    buttonText: 'Wybierz zestaw',
  },
  {
    id: 'profesjonalista',
    name: 'Zestaw Profesjonalny',
    target: 'Dla Hobbystów i Twórców',
    price: '499',
    currency: 'zł',
    description: 'Kompleksowe wyposażenie z użyciem najwyższej klasy materiałów.',
    features: [
      'Farby olejne serii profesjonalnej (10x40ml)',
      'Zestaw 6 pędzli ze szczeciny naturalnej',
      '2x Podobrazie lniane 50x70cm',
      'Sztaluga trójnożna studyjna',
      'Olej lniany i terpentyna balsamiczna'
    ],
    highlighted: true,
    buttonText: 'Najlepszy wybór',
  },
  {
    id: 'pracownia',
    name: 'Zaopatrzenie Pracowni',
    target: 'Dla Szkół i Zespołów',
    price: 'Wycena',
    currency: 'indywidualna',
    description: 'Hurtowe zamówienia dla pracowni artystycznych i szkół plastycznych.',
    features: [
      'Farby w pojemnościach od 500ml',
      'Ekonomiczne pakiety pędzli',
      'Bloki i papiery w ryzach',
      'Stały rabat dla instytucji -15%',
      'Dedykowany doradca klienta'
    ],
    highlighted: false,
    buttonText: 'Skontaktuj się',
  },
];
