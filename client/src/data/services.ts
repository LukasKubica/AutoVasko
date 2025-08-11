export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  price?: string;
  duration?: string;
  featured?: boolean;
  category: 'diagnostika' | 'opravy' | 'udrzba' | 'specialni' | 'ostatni';
  details: {
    fullDescription: string;
    features: string[];
    process: string[];
    benefits: string[];
  };
}

export const services: Service[] = [
  {
    id: 'kompletni-udrzba',
    title: 'Kompletní údržba - servis',
    description: 'Pravidelné dodržení postupů výrobce',
    icon: 'Wrench',
    category: 'udrzba',
    duration: '2-4 hodiny',
    details: {
      fullDescription: 'Kompletní údržba vozidla podle specifikací výrobce zahrnuje všechny pravidelné servisní úkony potřebné pro spolehlivý chod vašeho automobilu.',
      features: [
        'Výměna motorového oleje a filtru',
        'Kontrola a doplnění všech provozních kapalin',
        'Kontrola brzd a brzd. systému',
        'Kontrola podvozku a řízení',
        'Kontrola výfukového systému',
        'Kontrola elektrické soustavy'
      ],
      process: [
        'Příjem vozidla a kontrola servisní knihy',
        'Diagnostická kontrola všech systémů',
        'Výměna olejů a filtrů podle plánu',
        'Kontrola a seřízení podle potřeby',
        'Závěrečná kontrola a předání vozidla'
      ],
      benefits: [
        'Dodržení záruky výrobce',
        'Spolehlivý chod vozidla',
        'Předcházení drahým opravám',
        'Zachování hodnoty vozidla'
      ]
    }
  },
  {
    id: 'opravy-motoru',
    title: 'Opravy motorů a převodovek',
    description: 'Včetně automatických převodovek',
    icon: 'Engine',
    category: 'opravy',
    duration: '1-3 dny',
    details: {
      fullDescription: 'Specializujeme se na opravy všech typů motorů a převodovek, včetně moderních automatických převodovek s elektronickým řízením.',
      features: [
        'Opravy benzínových a dieselových motorů',
        'Servis manuálních i automatických převodovek',
        'Výměna spojky a spojkových sad',
        'Opravy rozvodového mechanismu',
        'Těsnění motoru a převodovky'
      ],
      process: [
        'Podrobná diagnostika závady',
        'Demontáž a kontrola komponentů',
        'Oprava nebo výměna poškozených dílů',
        'Montáž a seřízení systému',
        'Zkušební jízda a finální kontrola'
      ],
      benefits: [
        'Obnova výkonu motoru',
        'Prodloužení životnosti agregátů',
        'Úspora paliva',
        'Spolehlivé řazení převodovky'
      ]
    }
  },
  {
    id: 'turbodmychadla',
    title: 'Opravy a repase turbodmychadel',
    description: 'Specializovaný servis turbodmychadel',
    icon: 'Fan',
    category: 'opravy',
    duration: '1-2 dny',
    details: {
      fullDescription: 'Kompletní servis turbodmychadel všech typů a značek. Provádíme jak opravy, tak repase s použitím originálních dílů.',
      features: [
        'Diagnostika turbodmychadel',
        'Výměna ložisek a těsnění',
        'Vyvážení rotoru turbodmychadla',
        'Kontrola a oprava pneumatiky',
        'Výměna vzduchovodů'
      ],
      process: [
        'Demontáž turbodmychadla z vozidla',
        'Rozборka a kontrola všech součástí',
        'Výměna opotřebených dílů',
        'Sestavení a vyvážení',
        'Montáž a zkušební provoz'
      ],
      benefits: [
        'Obnovení původního výkonu',
        'Snížení spotřeby paliva',
        'Snížení emisí',
        'Prodloužení životnosti motoru'
      ]
    }
  },
  {
    id: 'diagnostika-elektro',
    title: 'Diagnostika elektronických systémů',
    description: 'Všech elektronických systémů',
    icon: 'Laptop',
    category: 'diagnostika',
    duration: '30 minut - 2 hodiny',
    details: {
      fullDescription: 'Moderní computerová diagnostika všech elektronických systémů vozidla pomocí originálních diagnostických přístrojů.',
      features: [
        'Diagnostika řídících jednotek',
        'Čtení a mazání chybových kódů',
        'Měření parametrů systémů',
        'Kontrola komunikace mezi moduly',
        'Základní nastavení po opravě'
      ],
      process: [
        'Připojení diagnostického zařízení',
        'Skenování všech systémů',
        'Analýza naměřených dat',
        'Identifikace závad',
        'Návrh řešení problému'
      ],
      benefits: [
        'Přesná identifikace závad',
        'Úspora času při opravě',
        'Předcházení budoucím problémům',
        'Správná funkce všech systémů'
      ]
    }
  },
  {
    id: 'geometrie',
    title: 'GEOMETRIE (3D)',
    description: 'Základní cena měření od 990 Kč bez DPH - na počkání!',
    icon: 'RulerCombined',
    category: 'specialni',
    price: 'od 990 Kč bez DPH',
    duration: '30-60 minut',
    featured: true,
    details: {
      fullDescription: '3D geometrie kol na nejmodernějším zařízení. Měření a seřízení geometrie všech typů vozidel včetně dodávek a SUV.',
      features: [
        '3D měření geometrie kol',
        'Seřízení sbíhavosti a odklonu',
        'Kontrola geometrie zadních kol',
        'Měření na počkání bez objednání',
        'Tisk protokolu o měření'
      ],
      process: [
        'Kontrola pneumatik a zavěšení',
        'Montáž měřicích hlavic',
        '3D skenování geometrie',
        'Seřízení podle specifikace výrobce',
        'Kontrolní měření a tisk protokolu'
      ],
      benefits: [
        'Rovnoměrné opotřebení pneumatik',
        'Lepší jízdní vlastnosti',
        'Nižší spotřeba paliva',
        'Bezpečnější jízda'
      ]
    }
  },
  {
    id: 'kalibrace-adas',
    title: 'KALIBRACE A SEŘÍZENÍ (BOSCH) ADAS',
    description: 'Asistenčních systémů po výměně čelních oken a po nehodě',
    icon: 'Camera',
    category: 'specialni',
    duration: '1-2 hodiny',
    featured: true,
    details: {
      fullDescription: 'Profesionální kalibrace asistenčních systémů ADAS pomocí originálního vybavení BOSCH. Nutné po výměně čelního skla nebo po nehodě.',
      features: [
        'Kalibrace kamer a radarů',
        'Seřízení systému udržování jízdy',
        'Kalibrace systému nouzového brždění',
        'Seřízení systému rozpoznávání značek',
        'Kontrola funkce všech ADAS systémů'
      ],
      process: [
        'Diagnostika ADAS systémů',
        'Umístění kalibračních terčů',
        'Statická kalibrace kamer',
        'Dynamická kalibrace při jízdě',
        'Kontrola funkčnosti systémů'
      ],
      benefits: [
        'Správná funkce bezpečnostních systémů',
        'Předcházení nehodám',
        'Komfort při jízdě',
        'Splnění požadavků pojišťovny'
      ]
    }
  },
  {
    id: 'brzdy-tlumic',
    title: 'Diagnostika a opravy brzd, tlumičů a náprav',
    description: 'Včetně geometrie',
    icon: 'Disc',
    category: 'opravy',
    duration: '1-3 hodiny',
    details: {
      fullDescription: 'Kompletní servis brzdového systému, tlumičů a zavěšení kol. Zajišťujeme bezpečnost a komfort jízdy.',
      features: [
        'Výměna brzdových destiček a kotoučů',
        'Servis brzdové kapaliny',
        'Výměna tlumičů pérování',
        'Opravy zavěšení kol',
        'Kontrola geometrie po opravě'
      ],
      process: [
        'Kontrola brzdového systému',
        'Demontáž opotřebených dílů',
        'Montáž nových komponentů',
        'Odvzdušnění brzdového systému',
        'Kontrolní jízda a seřízení geometrie'
      ],
      benefits: [
        'Zkrácení brzdné dráhy',
        'Lepší komfort jízdy',
        'Bezpečnější jízda',
        'Prodloužení životnosti pneumatik'
      ]
    }
  },
  {
    id: 'pneuservis-detail',
    title: 'Pneuservis kompletní',
    description: 'Včetně prodeje pneu a uskladnění',
    icon: 'Tire',
    category: 'udrzba',
    duration: '30-60 minut',
    details: {
      fullDescription: 'Kompletní pneuservis s možností nákupu nových pneumatik a jejich uskladnění. Zajišťujeme správné obození vozidla po celý rok.',
      features: [
        'Přezutí pneumatik',
        'Vyvážení kol',
        'Oprava defektů',
        'Prodej nových pneumatik',
        'Uskladnění pneumatik'
      ],
      process: [
        'Demontáž pneumatik',
        'Kontrola stavu pneumatik a disků',
        'Montáž nových/jiných pneumatik',
        'Vyvážení kol',
        'Kontrola tlaku a dokrucování'
      ],
      benefits: [
        'Bezpečná jízda za každého počasí',
        'Optimální životnost pneumatik',
        'Úspora místa doma',
        'Pohodlí při přezutí'
      ]
    }
  },
  {
    id: 'montaz-prislusenstvi',
    title: 'Montáž příslušenství',
    description: 'Včetně nastavení',
    icon: 'Settings',
    category: 'ostatni',
    duration: '1-4 hodiny',
    details: {
      fullDescription: 'Profesionální montáž a nastavení automobilového příslušenství všech typů. Zajišťujeme správnou funkci a bezpečnost.',
      features: [
        'Montáž navigací a rádií',
        'Instalace alarmů',
        'Montáž xenonů a LED světel',
        'Instalace couvacích kamer',
        'Nastavení a programování'
      ],
      process: [
        'Konzultace požadavků zákazníka',
        'Demontáž původního vybavení',
        'Instalace nového příslušenství',
        'Připojení a nastavení',
        'Instruktáž obsluhy'
      ],
      benefits: [
        'Moderní výbava vozidla',
        'Zvýšení komfortu a bezpečnosti',
        'Profesionální instalace',
        'Záruka na provedenou práci'
      ]
    }
  },
  {
    id: 'autoelektrikar',
    title: 'Autoelektrikářské práce',
    description: 'Kompletní elektroservis',
    icon: 'Zap',
    category: 'opravy',
    duration: '1-4 hodiny',
    details: {
      fullDescription: 'Specializovaný autoelektrikářský servis zahrnující opravu všech elektrických systémů moderních i starších vozidel.',
      features: [
        'Opravy alternátorů a startérů',
        'Výměna baterií',
        'Opravy elektrických rozvodů',
        'Servis světlometů',
        'Kontrola elektrických systémů'
      ],
      process: [
        'Diagnostika elektrických systémů',
        'Identifikace závady',
        'Demontáž vadných komponentů',
        'Oprava nebo výměna dílů',
        'Kontrola funkčnosti systému'
      ],
      benefits: [
        'Spolehlivá elektrická soustava',
        'Správná funkce světel',
        'Bezpečná jízda',
        'Předcházení výpadku na cestě'
      ]
    }
  },
  {
    id: 'opravy-havarovanch',
    title: 'Opravy havarovaných vozů',
    description: 'Včetně laku',
    icon: 'Paintbrush',
    category: 'opravy',
    duration: '1-7 dní',
    details: {
      fullDescription: 'Kompletní opravy havarovaných vozidel včetně karosářských prací a lakování. Spolupracujeme s pojišťovnami.',
      features: [
        'Karosářské opravy',
        'Lakování vozidel',
        'Výměna poškozených dílů',
        'Opravy plastových dílů',
        'Komunikace s pojišťovnou'
      ],
      process: [
        'Posouzení rozsahu poškození',
        'Vypracování kalkulace',
        'Objednání náhradních dílů',
        'Provedení oprav a lakování',
        'Předání opraveného vozidla'
      ],
      benefits: [
        'Obnovení původního vzhledu',
        'Zachování hodnoty vozidla',
        'Profesionální kvalita oprav',
        'Vyřízení pojistné události'
      ]
    }
  },
  {
    id: 'klempirske-prace',
    title: 'Klempířské práce',
    description: 'Karosářské opravy',
    icon: 'Hammer',
    category: 'opravy',
    duration: '1-3 dny',
    details: {
      fullDescription: 'Specializované klempířské práce zaměřené na opravu poškozené karoserie vozidla. Používáme moderní technologie a nástroje.',
      features: [
        'Vyrovnání plechových dílů',
        'Výměna poškozených plechů',
        'Opravy korozních míst',
        'Tmelení a broušení',
        'Příprava pro lakování'
      ],
      process: [
        'Demontáž poškozených částí',
        'Vyrovnání nebo výměna plechu',
        'Antikorozní ochrana',
        'Tmelení nerovností',
        'Broušení a příprava povrchu'
      ],
      benefits: [
        'Odstranění koroze',
        'Obnovení pevnosti karoserie',
        'Příprava pro kvalitní lakování',
        'Prodloužení životnosti vozidla'
      ]
    }
  },
  {
    id: 'stk-kontrola',
    title: 'Kontrola vozů před STK',
    description: 'A vyřízení STK',
    icon: 'ClipboardCheck',
    category: 'ostatni',
    duration: '1-2 hodiny',
    details: {
      fullDescription: 'Přípravná kontrola vozidla před státní technickou kontrolou a případné opravy potřebné k jejímu úspěšnému absolvování.',
      features: [
        'Kontrola všech systémů před STK',
        'Měření emisí',
        'Kontrola brzd a světel',
        'Opravy nutné k prokázání STK',
        'Vyřízení STK na stanici'
      ],
      process: [
        'Předběžná kontrola vozidla',
        'Identifikace problémů',
        'Provedení nutných oprav',
        'Kontrolní měření',
        'Doprovod na STK nebo vyřízení'
      ],
      benefits: [
        'Jistota úspěšného absolvování STK',
        'Úspora času a starostí',
        'Včasné odhalení závad',
        'Bezpečná jízda'
      ]
    }
  },
  {
    id: 'vyrizovani-formalit',
    title: 'Vyřizování formalit',
    description: 'Odhlášení, přihlášení, vyřizování DI',
    icon: 'FileText',
    category: 'ostatni',
    duration: '1-2 dny',
    details: {
      fullDescription: 'Kompletní servis při vyřizování administrativních záležitostí spojených s provozem vozidla. Ušetříme vám čas a starosti.',
      features: [
        'Odhlášení vozidel z evidence',
        'Přihlášení vozidel k provozu',
        'Vyřizování dokladů k importu',
        'Komunikace s úřady',
        'Příprava potřebných dokumentů'
      ],
      process: [
        'Konzultace potřebných úkonů',
        'Příprava dokumentace',
        'Vyřízení na příslušných úřadech',
        'Předání hotových dokladů',
        'Instruktáž dalšího postupu'
      ],
      benefits: [
        'Úspora času zákazníka',
        'Profesionální vyřízení',
        'Znalost aktuálních předpisů',
        'Minimalizace byrokratických chyb'
      ]
    }
  },
  {
    id: 'posouzeni-stavu',
    title: 'Posouzení stavu vozidla',
    description: 'Před nákupem',
    icon: 'SearchCheck',
    category: 'ostatni',
    duration: '1-2 hodiny',
    details: {
      fullDescription: 'Nezávislé posouzení technického stavu vozidla před jeho koupí. Pomůžeme vám učinit správné rozhodnutí a vyhnout se problémům.',
      features: [
        'Kontrola technického stavu',
        'Diagnostika všech systémů',
        'Posouzení opotřebení dílů',
        'Odhad nákladů na opravy',
        'Písemné zpracování zprávy'
      ],
      process: [
        'Vizuální kontrola vozidla',
        'Diagnostika motorových systémů',
        'Kontrola podvozku a brzd',
        'Zkušební jízda',
        'Vypracování detailní zprávy'
      ],
      benefits: [
        'Informované rozhodnutí o koupi',
        'Odhalení skrytých vad',
        'Podklad pro vyjednávání ceny',
        'Předcházení budoucím problémům'
      ]
    }
  },
  {
    id: 'vymeny-olej',
    title: 'Výměny olejů a filtrů',
    description: 'Brzd, tlumičů, rozvodů, skel, výfuků atd.',
    icon: 'Droplets',
    category: 'udrzba',
    duration: '1-3 hodiny',
    details: {
      fullDescription: 'Kompletní servis zahrnující výměnu všech provozních kapalin a filtrů podle doporučení výrobce vozidla.',
      features: [
        'Výměna motorového oleje',
        'Výměna olejových filtrů',
        'Výměna brzdové kapaliny',
        'Servis automatické převodovky',
        'Výměna chladicí kapaliny'
      ],
      process: [
        'Kontrola stavu kapalin',
        'Vypuštění starých olejů',
        'Výměna filtrů',
        'Nalití nových kvalitních olejů',
        'Kontrola těsnosti systémů'
      ],
      benefits: [
        'Spolehlivý chod motoru',
        'Prodloužení životnosti agregátů',
        'Lepší výkon vozidla',
        'Úspora na opravách'
      ]
    }
  },
  {
    id: 'klimatizace',
    title: 'Servis klimatizace',
    description: 'Výměna chladicího média, desinfekce',
    icon: 'Snowflake',
    category: 'udrzba',
    duration: '1-2 hodiny',
    details: {
      fullDescription: 'Kompletní servis klimatizačních systémů zahrnující výměnu chladicího média, desinfekci a kontrolu všech komponentů.',
      features: [
        'Výměna chladicího média',
        'Desinfekce klimatizace',
        'Kontrola kompresoru',
        'Výměna kabinového filtru',
        'Kontrola těsnosti systému'
      ],
      process: [
        'Odsání starého chladicího média',
        'Kontrola těsnosti systému',
        'Napuštění nového média',
        'Desinfekce výparníku',
        'Výměna kabinového filtru'
      ],
      benefits: [
        'Efektivní chlazení',
        'Čistý vzduch v kabině',
        'Předcházení poruchám',
        'Komfort při jízdě'
      ]
    }
  },
  {
    id: 'tazna-zarizeni',
    title: 'Tažná zařízení',
    description: 'Montáže Brink, Bosal, Westfalia, zamykání řadící páky DEFEND LOCK',
    icon: 'Link',
    category: 'ostatni',
    duration: '2-4 hodiny',
    details: {
      fullDescription: 'Profesionální montáž tažných zařízení renomovaných značek včetně elektrické přípravy a homologace.',
      features: [
        'Montáž tažných zařízení Brink, Bosal, Westfalia',
        'Elektrická příprava pro přívěs',
        'Homologace tažného zařízení',
        'Montáž zámků řadící páky DEFEND LOCK',
        'Instruktáž obsluhy'
      ],
      process: [
        'Výběr vhodného typu tažného zařízení',
        'Montáž mechanické části',
        'Instalace elektrické přípravy',
        'Homologace a zápis do TP',
        'Kontrola funkčnosti systému'
      ],
      benefits: [
        'Možnost tažení přívěsu',
        'Zvýšená funkcionalita vozidla',
        'Bezpečné připojení přívěsu',
        'Ochrana proti krádeži'
      ]
    }
  },
  {
    id: 'kontrola-po-koupi',
    title: 'Kontrola vozu po koupi',
    description: 'Kompletní prověření vozidla',
    icon: 'CheckCircle',
    category: 'ostatni',
    duration: '2-3 hodiny',
    details: {
      fullDescription: 'Důkladná kontrola nově zakoupeného vozidla s cílem odhalit případné skryté závady a navrhnout plán údržby.',
      features: [
        'Komplexní technická kontrola',
        'Diagnostika všech systémů',
        'Kontrola servisní historie',
        'Návrh plánu údržby',
        'Odhad nákladů na servis'
      ],
      process: [
        'Převzetí vozidla a dokumentů',
        'Systematická kontrola všech systémů',
        'Diagnostika elektroniky',
        'Zkušební jízda',
        'Vypracování doporučení'
      ],
      benefits: [
        'Znalost skutečného stavu vozidla',
        'Plánování budoucích oprav',
        'Bezpečnost při provozování',
        'Optimalizace nákladů na údržbu'
      ]
    }
  }
];

export const getServiceById = (id: string): Service | undefined => {
  return services.find(service => service.id === id);
};

export const getServicesByCategory = (category: Service['category']): Service[] => {
  return services.filter(service => service.category === category);
};

export const getFeaturedServices = (): Service[] => {
  return services.filter(service => service.featured);
};
