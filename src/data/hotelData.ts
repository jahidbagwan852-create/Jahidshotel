export type DietType = 'veg' | 'non-veg';

export type MenuCategory =
  | 'All'
  | 'Breakfast'
  | 'Starters'
  | 'Veg Special'
  | 'Non-Veg Special'
  | 'Main Course'
  | 'Rice & Biryani'
  | 'Breads'
  | 'Beverages';

export interface SpecialDish {
  id: string;
  name: string;
  tag: string;
  description: string;
  price: string;
  diet: DietType;
  image: string;
}

export interface MenuItem {
  id: string;
  category: Exclude<MenuCategory, 'All'>;
  name: string;
  description: string;
  price: string;
  diet: DietType;
}

export interface GalleryItem {
  id: string;
  category: string;
  title: string;
  image: string;
  wide: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  rating: number;
}

export const IMAGES = {
  heroDining: '/src/assets/images/hero_dining_spread_1797587423097.jpg',
  aboutInterior: '/src/assets/images/about_restaurant_interior_1797587422481.jpg',
  dumBiryani: '/src/assets/images/dish_dum_biryani_1797587421767.jpg',
  paneerMasala: '/src/assets/images/dish_paneer_masala_1797587424054.jpg',
  tandooriPlatter: '/src/assets/images/dish_tandoori_platter_1797587424231.jpg',
  vegThali: '/src/assets/images/dish_maharashtrian_thali_1797587423452.jpg',
} as const;

export const HOTEL_CONTACT = {
  name: 'JAHID HOTEL',
  locationShort: 'Natepute, Maharashtra, India',
  address: 'Main Road, Near ST Stand, Natepute, Tal. Malshiras, Dist. Solapur, Maharashtra 413109',
  phoneDisplay: '+91 98000 12345',
  phoneHref: 'tel:+919800012345',
  openingHours: 'Open Daily: 8:00 AM – 11:00 PM',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Natepute,Maharashtra,413109,India&t=&z=14&ie=UTF8&iwloc=&output=embed',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Natepute,Maharashtra,413109,India',
  instagramUrl: 'https://instagram.com/jahidhotel.natepute',
  facebookUrl: 'https://facebook.com/jahidhotelnatepute',
};

export const SPECIAL_DISHES: SpecialDish[] = [
  {
    id: 'dum-biryani',
    name: 'JAHID Special Dum Biryani',
    tag: 'House Favorite',
    description:
      'Aromatic long-grain basmati rice layered with tender spiced meat, caramelized onions, fresh mint, and saffron essence.',
    price: '₹260',
    diet: 'non-veg',
    image: IMAGES.dumBiryani,
  },
  {
    id: 'paneer-tikka-masala',
    name: 'Royal Paneer Tikka Masala',
    tag: "Chef's Special",
    description:
      'Char-grilled cottage cheese simmered in a velvety spiced tomato-cashew gravy, best paired with butter garlic naan.',
    price: '₹230',
    diet: 'veg',
    image: IMAGES.paneerMasala,
  },
  {
    id: 'tandoori-platter',
    name: 'Charcoal Tandoori Platter',
    tag: 'Signature Grill',
    description:
      'Marinated smoky tandoori delicacies served sizzling hot with house mint chutney and crisp onion rings.',
    price: '₹340',
    diet: 'non-veg',
    image: IMAGES.tandooriPlatter,
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  'All',
  'Breakfast',
  'Starters',
  'Veg Special',
  'Non-Veg Special',
  'Main Course',
  'Rice & Biryani',
  'Breads',
  'Beverages',
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'kanda-poha',
    category: 'Breakfast',
    name: 'Kanda Poha',
    description:
      'Flattened rice tempered with mustard seeds, curry leaves, roasted peanuts, sev, and fresh lemon.',
    price: '₹50',
    diet: 'veg',
  },
  {
    id: 'masala-dosa',
    category: 'Breakfast',
    name: 'Crispy Masala Dosa',
    description:
      'Golden crisp dosa stuffed with spiced potato masala, served with hot sambar and fresh coconut chutney.',
    price: '₹90',
    diet: 'veg',
  },
  {
    id: 'misal-pav',
    category: 'Breakfast',
    name: 'Special Misal Pav',
    description:
      'Spicy sprouted moth bean curry topped with crunchy farsan, chopped onions, and two soft buttered pav.',
    price: '₹85',
    diet: 'veg',
  },
  {
    id: 'paneer-tikka',
    category: 'Starters',
    name: 'Paneer Tikka',
    description:
      'Fresh cottage cheese cubes marinated in yogurt and tandoori spices, roasted to perfection over charcoal.',
    price: '₹210',
    diet: 'veg',
  },
  {
    id: 'veg-manchurian',
    category: 'Starters',
    name: 'Veg Crispy Manchurian',
    description:
      'Golden fried vegetable dumplings tossed in a flavorful garlic, soy, and spring onion Indo-Chinese glaze.',
    price: '₹160',
    diet: 'veg',
  },
  {
    id: 'chicken-65',
    category: 'Starters',
    name: 'Chicken 65',
    description:
      'Crisp boneless chicken bites tossed with aromatic curry leaves, crushed garlic, and bold Southern spices.',
    price: '₹230',
    diet: 'non-veg',
  },
  {
    id: 'veg-thali',
    category: 'Veg Special',
    name: 'JAHID Special Veg Thali',
    description:
      'Complete family meal with two seasonal curries, dal fry, jeera rice, 3 rotis, papad, salad, and sweet.',
    price: '₹240',
    diet: 'veg',
  },
  {
    id: 'paneer-butter-masala',
    category: 'Veg Special',
    name: 'Paneer Butter Masala',
    description:
      'Rich, creamy tomato-butter gravy delicately spiced with kasuri methi and tender paneer cubes.',
    price: '₹220',
    diet: 'veg',
  },
  {
    id: 'kaju-curry',
    category: 'Veg Special',
    name: 'Kaju Curry Masala',
    description:
      'Golden roasted cashews simmered in a mildly sweet, aromatic onion-tomato gravy finished with cream.',
    price: '₹240',
    diet: 'veg',
  },
  {
    id: 'tandoori-chicken',
    category: 'Non-Veg Special',
    name: 'Tandoori Chicken (Half)',
    description:
      'Bone-in chicken marinated overnight in spiced curd and roasted over glowing embers for authentic smoky taste.',
    price: '₹290',
    diet: 'non-veg',
  },
  {
    id: 'butter-chicken',
    category: 'Non-Veg Special',
    name: 'Butter Chicken',
    description:
      'Succulent tandoori chicken tikka simmered in a smooth, rich tomato and butter sauce.',
    price: '₹270',
    diet: 'non-veg',
  },
  {
    id: 'mutton-kolhapuri',
    category: 'Non-Veg Special',
    name: 'Mutton Kolhapuri',
    description:
      'Slow-braised tender mutton cooked in traditional roasted dry-coconut, sesame, and red chili Kolhapuri masala.',
    price: '₹320',
    diet: 'non-veg',
  },
  {
    id: 'dal-tadka',
    category: 'Main Course',
    name: 'Dal Tadka',
    description:
      'Comforting yellow toor and moong lentils tempered with desi ghee, roasted cumin, garlic, and red chilies.',
    price: '₹150',
    diet: 'veg',
  },
  {
    id: 'veg-kolhapuri',
    category: 'Main Course',
    name: 'Veg Kolhapuri Handi',
    description:
      'Farm-fresh mixed vegetables slow-cooked in a bold, spicy Maharashtrian handi masala.',
    price: '₹190',
    diet: 'veg',
  },
  {
    id: 'chicken-masala',
    category: 'Main Course',
    name: 'Homestyle Chicken Masala',
    description:
      'Hearty bone-in chicken cooked in caramelized onion-ginger gravy, ideal with bhakri or tandoori roti.',
    price: '₹240',
    diet: 'non-veg',
  },
  {
    id: 'chicken-dum-biryani',
    category: 'Rice & Biryani',
    name: 'Royal Chicken Dum Biryani',
    description:
      'Fragrant saffron basmati rice sealed and slow-cooked on dum with spiced chicken, mint, and fried onions.',
    price: '₹250',
    diet: 'non-veg',
  },
  {
    id: 'veg-dum-biryani',
    category: 'Rice & Biryani',
    name: 'Subz Veg Dum Biryani',
    description:
      'Long-grain basmati rice layered with marinated garden vegetables, paneer, and whole spices, served with raita.',
    price: '₹190',
    diet: 'veg',
  },
  {
    id: 'jeera-rice',
    category: 'Rice & Biryani',
    name: 'Jeera Rice',
    description:
      'Fluffy steamed basmati rice lightly tossed in pure ghee with crackling cumin seeds and fresh coriander.',
    price: '₹120',
    diet: 'veg',
  },
  {
    id: 'butter-garlic-naan',
    category: 'Breads',
    name: 'Butter Garlic Naan',
    description:
      'Soft, pillowy tandoor-baked flatbread brushed generously with melted butter and finely minced garlic.',
    price: '₹55',
    diet: 'veg',
  },
  {
    id: 'tandoori-roti',
    category: 'Breads',
    name: 'Tandoori Roti',
    description:
      'Crisp-edged whole-wheat flatbread baked fresh inside our traditional clay tandoor.',
    price: '₹25',
    diet: 'veg',
  },
  {
    id: 'masala-chaas',
    category: 'Beverages',
    name: 'Fresh Masala Chaas',
    description:
      'Chilled spiced buttermilk blended with roasted cumin, black salt, ginger, and fresh coriander.',
    price: '₹45',
    diet: 'veg',
  },
  {
    id: 'punjabi-lassi',
    category: 'Beverages',
    name: 'Sweet Punjabi Lassi',
    description:
      'Thick, creamy churned yogurt drink delicately flavored with cardamom and topped with crushed pistachios.',
    price: '₹70',
    diet: 'veg',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-feast',
    category: 'Family Dining',
    title: 'Evening Family Spread & Candlelit Table',
    image: IMAGES.heroDining,
    wide: true,
  },
  {
    id: 'gallery-biryani',
    category: 'Special Dishes',
    title: 'Signature Saffron Dum Biryani',
    image: IMAGES.dumBiryani,
    wide: false,
  },
  {
    id: 'gallery-paneer',
    category: 'Food Presentation',
    title: 'Creamy Paneer & Butter Garlic Naan',
    image: IMAGES.paneerMasala,
    wide: false,
  },
  {
    id: 'gallery-hall',
    category: 'Dining Space',
    title: 'Comfortable Seating for Families',
    image: IMAGES.aboutInterior,
    wide: false,
  },
  {
    id: 'gallery-thali',
    category: 'Delicious Food',
    title: 'JAHID Special Veg Thali on Brass Platter',
    image: IMAGES.vegThali,
    wide: true,
  },
  {
    id: 'gallery-tandoori',
    category: 'Signature Grill',
    title: 'Sizzling Charcoal Tandoori Platter',
    image: IMAGES.tandooriPlatter,
    wide: false,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'rahul-deshmukh',
    quote:
      'We visited JAHID HOTEL with our parents and kids for Sunday dinner. The seating is very comfortable, the staff is polite, and both the Paneer Butter Masala and Dum Biryani were outstanding.',
    author: 'Rahul Deshmukh',
    role: 'Family Diner · Natepute',
    rating: 5,
  },
  {
    id: 'sneha-kulkarni',
    quote:
      'One of the cleanest and most welcoming family restaurants on this route. Quick service, fresh hot rotis, and reasonable prices make it our regular stop whenever we travel through Natepute.',
    author: 'Sneha Kulkarni',
    role: 'Visitor · Solapur',
    rating: 5,
  },
  {
    id: 'imran-shaikh',
    quote:
      'Great ambiance and consistent taste. Their Tandoori Platter and Special Veg Thali are must-try dishes if you are dining with a group.',
    author: 'Imran Shaikh',
    role: 'Local Resident · Malshiras',
    rating: 5,
  },
];

export const WHY_US_PILLARS = [
  {
    number: '01',
    title: 'Delicious Food',
    description:
      'Thoughtfully prepared dishes with authentic spices, fresh ingredients, and rich flavors made to order.',
  },
  {
    number: '02',
    title: 'Family Dining',
    description:
      'Spacious and comfortable seating tailored for families, elders, children, and group celebrations.',
  },
  {
    number: '03',
    title: 'Welcoming Atmosphere',
    description:
      'Clean, calm, and inviting interiors paired with attentive hospitality that makes every guest feel at home.',
  },
  {
    number: '04',
    title: 'Convenient Location',
    description:
      'Situated on Main Road near ST Stand in Natepute—an easy and accessible stop for local residents and travelers.',
  },
];
