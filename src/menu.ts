export type MenuItem = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  preparationTime: number;
  imageUrl: string;
};

export const menuItems: MenuItem[] = [
  {
    id: 'plov', name: 'Uzbek Plov', category: 'Main dishes',
    description: 'Traditional rice cooked with tender beef, carrots, onions and fragrant spices.',
    price: 45000, preparationTime: 60,
    imageUrl: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=900',
  },
  {
    id: 'salad', name: 'Achichuk Salad', category: 'Salads',
    description: 'A fresh salad of tomatoes, onions and herbs, served with a light dressing.',
    price: 20000, preparationTime: 10,
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900',
  },
  {
    id: 'samsa', name: 'Beef Samsa', category: 'Bakery',
    description: 'Golden baked pastry filled with seasoned beef and onions.',
    price: 18000, preparationTime: 25,
    imageUrl: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=900',
  },
  {
    id: 'manti', name: 'Steamed Manti', category: 'Main dishes',
    description: 'Hand-folded dumplings filled with beef and onions, served warm.',
    price: 38000, preparationTime: 35,
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=900&q=80',
  },
];

export const formatPrice = (price: number) => `${price.toLocaleString('en-US')} UZS`;
