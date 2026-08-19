export const menuCategories = [
  "All",
  "Pizza",
  "Burgers",
  "Sandwiches",
  "Shawarma",
  "Paratha Rolls",
  "Pasta",
  "Wings",
  "Starters",
  "Fries"
];

export const menuData = [
  // ================= PIZZAS =================
  {
    id: 'pizza-crown',
    name: 'Special Crown Crust Pizza',
    category: 'Pizza',
    description: 'Special loaded crown crust pizza with rich cheese and toppings.',
    prices: { s: '--', m: 1200, l: 1799 },
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'pizza-fajita',
    name: 'Special Fajita Pizza',
    category: 'Pizza',
    description: 'Spicy chicken fajita chunks with onions, capsicum, and heavy cheese.',
    prices: { s: 550, m: 1050, l: 1699 },
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'pizza-kebabis',
    name: 'Special Kebabis Bites Pizza',
    category: 'Pizza',
    description: 'Loaded with flavorful kabab bites and secret sauce.',
    prices: { s: 600, m: 1190, l: 1790 },
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'pizza-cheese-stuffed',
    name: 'Special Cheese Stuffed Pizza',
    category: 'Pizza',
    description: 'Double crust stuffed with liquid mozzarella cheese.',
    prices: { s: 650, m: 1290, l: 1950 },
    image: 'https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'pizza-tikka-boti',
    name: 'Special Tikka Boti Pizza',
    category: 'Pizza',
    description: 'Traditional desi tikka boti chunks baked to perfection.',
    prices: { s: 600, m: 1100, l: 1690 },
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&q=80&w=500'
  },

  // ================= BURGERS =================
  {
    id: 'burger-zinger',
    name: 'Zinger Burger',
    category: 'Burgers',
    description: 'Crispy fried chicken breast fillet with lettuce and mayo.',
    price: 380,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'burger-peti',
    name: 'Peti Burger',
    category: 'Burgers',
    description: 'Classic chicken patty burger with special sauce.',
    price: 290,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'burger-chapli',
    name: 'Chapli Burger',
    category: 'Burgers',
    description: 'Spicy traditional chapli kabab patty inside soft burger buns.',
    price: 290,
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'burger-grill',
    name: 'Grill Burger',
    category: 'Burgers',
    description: 'Juicy grilled chicken fillet with smoky flavor.',
    price: 420,
    image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'burger-kebab',
    name: 'Kebab Burger',
    category: 'Burgers',
    description: 'Delicious chicken kabab style burger.',
    price: 260,
    image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'burger-crunch-crispy',
    name: 'Crunch and Crispy Burger',
    category: 'Burgers',
    description: 'Extra crispy chicken crunch with double crunch coating.',
    price: 580,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'burger-lawa',
    name: 'Lawa Burger',
    category: 'Burgers',
    description: 'Molten cheese lava bursting inside a heavy chicken burger.',
    price: 590,
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'burger-crunch-tower',
    name: 'Crunch Tower Burger',
    category: 'Burgers',
    description: 'Double decker crispy zinger tower with cheese slice.',
    price: 520,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'burger-bbq-peti-tower',
    name: 'B.B.Q Peti Tower Burger',
    category: 'Burgers',
    description: 'BBQ flavored patty tower loaded with sauces.',
    price: 480,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'burger-special',
    name: 'Special Burger',
    category: 'Burgers',
    description: 'Chef special grand burger loaded with extra cheese and meat.',
    price: 590,
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&q=80&w=500'
  },

  // ================= SANDWICHES =================
  {
    id: 'sandwich-fajita',
    name: 'Fajita Sandwich',
    category: 'Sandwiches',
    description: 'Grilled fajita chicken strips with veggies in toasted bread.',
    price: 550,
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'sandwich-crunch',
    name: 'Crunch Sandwich',
    category: 'Sandwiches',
    description: 'Crispy fried chicken chunks with creamy mayo and lettuce.',
    price: 650,
    image: 'https://images.unsplash.com/photo-1539252554453-80ab65ce3586?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'sandwich-chapli',
    name: 'Chapli Sandwich',
    category: 'Sandwiches',
    description: 'Desi style chapli kabab sandwich.',
    price: 450,
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'sandwich-club',
    name: 'Club Sandwich',
    category: 'Sandwiches',
    description: 'Three-layered classic club sandwich with chicken, egg, and fries.',
    price: 490,
    image: 'https://images.unsplash.com/photo-1554456854-55a089fd0cbd?auto=format&fit=crop&q=80&w=500'
  },

  // ================= SHAWARMA =================
  {
    id: 'shawarma-chicken',
    name: 'Chicken Shawarma',
    category: 'Shawarma',
    description: 'Tender chicken strips with garlic sauce wrapped in pita bread.',
    price: 270,
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'shawarma-zinger',
    name: 'Zinger Shawarma',
    category: 'Shawarma',
    description: 'Crispy zinger strip wrapped with special garlic sauce and fries.',
    price: 380,
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'shawarma-platter',
    name: 'Platter Shawarma',
    category: 'Shawarma',
    description: 'Open shawarma platter served with fries, salad, and extra chicken.',
    price: 470,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'shawarma-cheese',
    name: 'Chicken Cheese Shawarma',
    category: 'Shawarma',
    description: 'Chicken shawarma loaded with melting cheese.',
    price: 330,
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=500'
  },

  // ================= PARATHA ROLLS =================
  {
    id: 'roll-chicken-paratha',
    name: 'Chicken Paratha Roll',
    category: 'Paratha Rolls',
    description: 'Juicy chicken chunks wrapped inside a flaky fried paratha.',
    price: 310,
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'roll-zinger-paratha',
    name: 'Zinger Paratha Roll',
    category: 'Paratha Rolls',
    description: 'Crispy zinger fillet rolled inside a hot paratha.',
    price: 410,
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'roll-chicken-cheese-paratha',
    name: 'Chicken Cheese Paratha Roll',
    category: 'Paratha Rolls',
    description: 'Paratha roll loaded with chicken and gooey cheese.',
    price: 380,
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'roll-kebabish',
    name: 'Kebabish Paratha Roll',
    category: 'Paratha Rolls',
    description: 'Flavorful kabab roll with signature chutneys.',
    price: 290,
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'wrap-chipotle',
    name: 'Chipotle Wrap',
    category: 'Paratha Rolls',
    description: 'Spicy chipotle chicken wrapped in tortilla bread.',
    price: 550,
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=500'
  },

  // ================= PASTA =================
  {
    id: 'pasta-crispy',
    name: 'Crispy Pasta',
    category: 'Pasta',
    description: 'Creamy pasta topped with crispy chicken pieces.',
    price: 750,
    image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281229?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'pasta-chicken-cheese',
    name: 'Chicken Cheese Pasta',
    category: 'Pasta',
    description: 'Baked pasta with rich white sauce, chicken, and extra cheese.',
    price: 690,
    image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'pasta-alfredo',
    name: 'Alfredo Pasta',
    category: 'Pasta',
    description: 'Classic creamy Italian alfredo pasta with grilled chicken.',
    price: 750,
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&q=80&w=500'
  },

  // ================= WINGS =================
  {
    id: 'wings-special-malai',
    name: 'Special Malai Wings',
    category: 'Wings',
    description: 'Creamy and tender malai flavored chicken wings.',
    prices: { '5pcs': 350, '10pcs': 600 },
    image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'wings-pari-pari',
    name: 'Pari Pari Wings',
    category: 'Wings',
    description: 'Spicy peri peri glazed chicken wings.',
    prices: { '5pcs': 300, '10pcs': 550 },
    image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'wings-hot',
    name: 'Hot Wings',
    category: 'Wings',
    description: 'Fiery hot and crispy fried wings.',
    prices: { '5pcs': 350, '10pcs': 600 },
    image: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'wings-grill',
    name: 'Grill Wings',
    category: 'Wings',
    description: 'Smoky grilled wings with barbecue spices.',
    prices: { '5pcs': 290, '10pcs': 500 },
    image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&q=80&w=500'
  },

  // ================= STARTERS =================
  {
    id: 'starter-nuggets-5',
    name: 'Nuggets (5 pcs)',
    category: 'Starters',
    description: 'Crispy golden chicken nuggets.',
    price: 290,
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'starter-nuggets-10',
    name: 'Nuggets (10 pcs)',
    category: 'Starters',
    description: 'Crispy golden chicken nuggets family pack.',
    price: 500,
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'starter-thai-broast',
    name: 'Thai Broast',
    category: 'Starters',
    description: 'Crispy spiced Thai style fried chicken piece.',
    price: 280,
    image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&q=80&w=500'
  },

  // ================= FRIES =================
  {
    id: 'fries-plain',
    name: 'Plain Fries',
    category: 'Fries',
    description: 'Crispy salted French fries.',
    price: 250,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'fries-garlic-mayo',
    name: 'Garlic Mayo Fries',
    category: 'Fries',
    description: 'Fries drizzled with creamy garlic mayo sauce.',
    price: 280,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'fries-special-cheese',
    name: 'Special Cheese Fries',
    category: 'Fries',
    description: 'Fries topped with rich signature cheese sauce.',
    price: 490,
    image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'fries-loaded',
    name: 'Loaded Fries',
    category: 'Fries',
    description: 'Fries loaded with chicken chunks, sauces, and veggies.',
    price: 450,
    image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'fries-cheese-loaded',
    name: 'Cheese Loaded Fries',
    category: 'Fries',
    description: 'Extremely loaded fries with extra cheese layer and chicken.',
    price: 550,
    image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&q=80&w=500'
  }
];

export const menuItems = menuData;