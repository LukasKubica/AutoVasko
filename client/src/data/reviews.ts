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
    name: 'Milan Ďurica',
    initials: 'MD',
    date: '3 týdny',
    rating: 5,
    verified: true,
    backgroundColor: 'bg-green-600',
    text: 'Velmi dobrá zkušenost, majitel je skvělý, bezproblémová jednání, doporučuji...'
  },
  {
    id: '2',
    name: 'Jakub Dudka',
    initials: 'JD',
    date: '6 měsíců',
    rating: 5,
    verified: true,
    backgroundColor: 'bg-blue-600',
    text: 'Stále je to servis, kde rozumí řemeslu. Takže jen zde.'
  },
  {
    id: '3',
    name: 'František',
    initials: 'F',
    date: '4 roky',
    rating: 5,
    verified: true,
    backgroundColor: 'bg-purple-600',
    text: 'Velmi dobrá komunikace, ochotnost. Tento servis využívám více než půl roku a zatím bez výhrad.'
  },
  {
    id: '4',
    name: 'Tomáš Novák',
    initials: 'TN',
    date: '2 měsíce',
    rating: 5,
    verified: true,
    backgroundColor: 'bg-red-500',
    text: 'Profesionální přístup, rychlé vyřízení, férové ceny. Mohu jen doporučit.'
  },
  {
    id: '5',
    name: 'Pavel Krejčí',
    initials: 'PK',
    date: '1 měsíc',
    rating: 5,
    verified: true,
    backgroundColor: 'bg-yellow-500',
    text: 'Výborný servis, rychlé termíny a kvalitní práce. Určitě se vrátím.'
  },
  {
    id: '6',
    name: 'Martin Svoboda',
    initials: 'MS',
    date: '3 měsíce',
    rating: 5,
    verified: true,
    backgroundColor: 'bg-indigo-600',
    text: 'Spolehlivý autoservis s perfektním přístupem k zákazníkovi.'
  },
  {
    id: '7',
    name: 'Jana Procházková',
    initials: 'JP',
    date: '2 týdny',
    rating: 5,
    verified: true,
    backgroundColor: 'bg-pink-500',
    text: 'Moc děkuji za rychlou opravu. Vše proběhlo hladce a bez problémů.'
  },
  {
    id: '8',
    name: 'Petr Dvořák',
    initials: 'PD',
    date: '5 měsíců',
    rating: 5,
    verified: true,
    backgroundColor: 'bg-teal-600',
    text: 'Nejlepší autoservis v okolí. Vždy spokojený s kvalitou služeb.'
  }
];

export const summaryReview = {
  title: 'Souhrn recenzí',
  subtitle: 'Na základě 43 recenzí',
  text: 'Zákazníci vyzdvihují profesionální přístup, rychlé vyřizování a kvalitní práce. Oceňují především bezproblémovou komunikaci, férové ceny a spolehlivost servisu. Majitel je často chválen za osobní přístup...'
};
