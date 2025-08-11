export interface Review {
  id: string;
  name: string;
  initials: string;
  avatar?: string;
  date: string;
  rating: number;
  verified: boolean;
  text: string;
  backgroundColor?: string;
}

export const reviews: Review[] = [
  {
    id: '1',
    name: 'Milan Lubinsky',
    initials: 'M',
    date: '8 srpna 2025',
    rating: 5,
    verified: true,
    backgroundColor: 'bg-green-600',
    text: 'Super autoservis, vybavené v čo najkratšom čase. Od termínu až po robotu. Nenene komplet brzdy, a gufera prevodovky. Minule menené aj rozvody. Spokojnosť.'
  },
  {
    id: '2',
    name: 'Oliver Vyslouzil',
    initials: 'O',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    date: '7 srpna 2025',
    rating: 5,
    verified: true,
    text: 'Profesionální přístup s ľudským odkomunikovaním diagnostiky a následných řešení problémov. Vyšli mi v ústreť s urgenciou termínu. Určite sa vrátím.'
  },
  {
    id: '3',
    name: 'Lubomir Maron',
    initials: 'L',
    date: '6 srpna 2025',
    rating: 5,
    verified: true,
    backgroundColor: 'bg-blue-600',
    text: 'Vynikající servis. Vždy spokojnost.'
  },
  {
    id: '4',
    name: 'Zoltan Imre',
    initials: 'Z',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    date: '6 srpna 2025',
    rating: 5,
    verified: true,
    text: 'Maximálna spokojnosť, komfortná online rezervácia a rychle vybavenie servisu prevodovky'
  },
  {
    id: '5',
    name: 'Tomas Michalko',
    initials: 'T',
    date: '5 srpna 2025',
    rating: 5,
    verified: true,
    backgroundColor: 'bg-pink-500',
    text: 'Maximálna rychlost spokojnost aj kvalita práce'
  },
  {
    id: '6',
    name: 'Sumegh Viktor',
    initials: 'S',
    date: '4 srpna 2025',
    rating: 5,
    verified: true,
    backgroundColor: 'bg-purple-600',
    text: 'Velmi rychlý a spolehlivý servis.'
  },
  {
    id: '7',
    name: 'Jan Repasky',
    initials: 'J',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    date: '4 srpna 2025',
    rating: 5,
    verified: true,
    text: 'Vynikajúci servis, vynikajúci prístup. Skapalo mi auto a pomohli mi so všetkým.'
  },
  {
    id: '8',
    name: 'Lucka Andrejčíková',
    initials: 'L',
    date: '29 července 2025',
    rating: 5,
    verified: true,
    backgroundColor: 'bg-red-500',
    text: 'Veľká spokojnosť! PV autoservis môžem len odporučiť. Online objednavkový systém, jednoduchy, termíny rychle a jasné.'
  }
];

export const summaryReview = {
  title: 'Súhrn recenzie',
  subtitle: 'Na základe 158 recenzií',
  text: 'Spokojenost zákazníků s PVS Autoservis są mimořádně pozitivní, zdůrazňují přátelský a profesionální personál a rychle služby. Zákazníci oceňují pohodlné plánování a příjemné interakce...'
};
