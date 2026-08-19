import { useState } from 'react';

const menuCategories = [
  "All",
  "Fast Food",
  "Desi Food"
];

const menuData = [
  // ================= FAST FOOD PORTION =================
  // Special Pizza
  { id: 'p-crown', name: 'Special Crown Crust Pizza', category: 'Fast Food', subCategory: 'Pizza', prices: { s: '--', m: 1200, l: 1799 }, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=500' },
  { id: 'p-fajita', name: 'Special Fajita Pizza', category: 'Fast Food', subCategory: 'Pizza', prices: { s: 550, m: 1050, l: 1699 }, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=500' },
  { id: 'p-kebabis', name: 'Special Kebabis Bites Pizza', category: 'Fast Food', subCategory: 'Pizza', prices: { s: 600, m: 1190, l: 1790 }, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&q=80&w=500' },
  { id: 'p-cheese', name: 'Special Cheese Stuffed Pizza', category: 'Fast Food', subCategory: 'Pizza', prices: { s: 650, m: 1290, l: 1950 }, image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&q=80&w=500' },
  { id: 'p-tikka', name: 'Special Tikka Boti Pizza', category: 'Fast Food', subCategory: 'Pizza', prices: { s: 600, m: 1100, l: 1690 }, image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&q=80&w=500' },

  // Burgers
  { id: 'b-zinger', name: 'Zinger Burger', category: 'Fast Food', subCategory: 'Burger', price: 380, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=500' },
  { id: 'b-peti', name: 'Peti Burger', category: 'Fast Food', subCategory: 'Burger', price: 290, image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=500' },
  { id: 'b-chapli', name: 'Chapli Burger', category: 'Fast Food', subCategory: 'Burger', price: 290, image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&q=80&w=500' },
  { id: 'b-grill', name: 'Grill Burger', category: 'Fast Food', subCategory: 'Burger', price: 420, image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&q=80&w=500' },
  { id: 'b-kebab', name: 'Kebab Burger', category: 'Fast Food', subCategory: 'Burger', price: 260, image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&q=80&w=500' },
  { id: 'b-crunch', name: 'Crunch and crispy Burger', category: 'Fast Food', subCategory: 'Burger', price: 580, image: 'https://images.unsplash.com/photo-1624463759085-d603a115869a?auto=format&fit=crop&q=80&w=500' },
  { id: 'b-lawa', name: 'Lawa Burger', category: 'Fast Food', subCategory: 'Burger', price: 590, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=500' },
  { id: 'b-tower', name: 'Crunch Tower', category: 'Fast Food', subCategory: 'Burger', price: 520, image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&q=80&w=500' },
  { id: 'b-bbq', name: 'B.B.Q Peti Tower', category: 'Fast Food', subCategory: 'Burger', price: 480, image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=500' },
  { id: 'b-special', name: 'Special Burger', category: 'Fast Food', subCategory: 'Burger', price: 590, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=500' },

  // Sandwiches
  { id: 's-fajita', name: 'Fajita Sandwich', category: 'Fast Food', subCategory: 'Sandwich', price: 550, image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=500' },
  { id: 's-crunch', name: 'Crunch Sandwich', category: 'Fast Food', subCategory: 'Sandwich', price: 650, image: 'https://images.unsplash.com/photo-1554456854-55a089fd0cbd?auto=format&fit=crop&q=80&w=500' },
  { id: 's-chapli', name: 'Chapli Sandwich', category: 'Fast Food', subCategory: 'Sandwich', price: 450, image: 'https://images.unsplash.com/photo-1539252554453-80ab65ce3586?auto=format&fit=crop&q=80&w=500' },
  { id: 's-club', name: 'Club Sandwich', category: 'Fast Food', subCategory: 'Sandwich', price: 490, image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=500' },

  // Shawarma
  { id: 'sh-chicken', name: 'Chicken Shawarma', category: 'Fast Food', subCategory: 'Shawarma', price: 270, image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=500' },
  { id: 'sh-zinger', name: 'Zinger Shawarma', category: 'Fast Food', subCategory: 'Shawarma', price: 380, image: 'https://images.unsplash.com/photo-1529042216969-373a266d5b9d?auto=format&fit=crop&q=80&w=500' },
  { id: 'sh-platter', name: 'Platter Shawarma', category: 'Fast Food', subCategory: 'Shawarma', price: 470, image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=500' },
  { id: 'sh-cheese', name: 'Chicken Cheese Shawarma', category: 'Fast Food', subCategory: 'Shawarma', price: 330, image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=500' },

  // Paratha Roll
  { id: 'r-chicken', name: 'Chicken Pratha Roll', category: 'Fast Food', subCategory: 'Paratha Roll', price: 310, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=500' },
  { id: 'r-zinger', name: 'Zinger Pratha Roll', category: 'Fast Food', subCategory: 'Paratha Roll', price: 410, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=500' },
  { id: 'r-cheese', name: 'Chicken Cheese Pratha', category: 'Fast Food', subCategory: 'Paratha Roll', price: 380, image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&q=80&w=500' },
  { id: 'r-kebabish', name: 'Kebabish Pratha Roll', category: 'Fast Food', subCategory: 'Paratha Roll', price: 290, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=500' },
  { id: 'r-chipotle', name: 'Chipotle Wrap', category: 'Fast Food', subCategory: 'Paratha Roll', price: 550, image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=500' },

  // Pasta
  { id: 'pas-crispy', name: 'Crispy Pasta', category: 'Fast Food', subCategory: 'Pasta', price: 750, image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281229?auto=format&fit=crop&q=80&w=500' },
  { id: 'pas-cheese', name: 'Chicken Cheese Pasta', category: 'Fast Food', subCategory: 'Pasta', price: 690, image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&q=80&w=500' },
  { id: 'pas-alfredo', name: 'Alfredo Pasta', category: 'Fast Food', subCategory: 'Pasta', price: 750, image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&q=80&w=500' },

  // Starters & Fries & Wings
  { id: 'st-nuggets-5', name: 'Nuggets (5 pcs)', category: 'Fast Food', subCategory: 'Starters', price: 290, image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&q=80&w=500' },
  { id: 'st-nuggets-10', name: 'Nuggets (10 pcs)', category: 'Fast Food', subCategory: 'Starters', price: 500, image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&q=80&w=500' },
  { id: 'st-broast', name: 'Thai Broast', category: 'Fast Food', subCategory: 'Starters', price: 280, image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&q=80&w=500' },
  { id: 'f-plane', name: 'Plane Fries', category: 'Fast Food', subCategory: 'Fries', price: 250, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=500' },
  { id: 'f-garlic', name: 'Garlic mayo Fries', category: 'Fast Food', subCategory: 'Fries', price: 280, image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&q=80&w=500' },
  { id: 'f-cheese', name: 'Special Cheese Fries', category: 'Fast Food', subCategory: 'Fries', price: 490, image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&q=80&w=500' },
  { id: 'f-loaded', name: 'Loaded Fries', category: 'Fast Food', subCategory: 'Fries', price: 450, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=500' },
  { id: 'f-cheeseloaded', name: 'Cheese loaded Fries', category: 'Fast Food', subCategory: 'Fries', price: 550, image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&q=80&w=500' },
  { id: 'w-malai', name: 'Special Malai Wings', category: 'Fast Food', subCategory: 'Wings', prices: { '5pcs': 350, '10pcs': 600 }, image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&q=80&w=500' },
  { id: 'w-paripari', name: 'Pari Pari Wings', category: 'Fast Food', subCategory: 'Wings', prices: { '5pcs': 300, '10pcs': 550 }, image: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&q=80&w=500' },
  { id: 'w-hot', name: 'Hot Wings', category: 'Fast Food', subCategory: 'Wings', prices: { '5pcs': 350, '10pcs': 600 }, image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&q=80&w=500' },
  { id: 'w-grill', name: 'Grill Wings', category: 'Fast Food', subCategory: 'Wings', prices: { '5pcs': 290, '10pcs': 500 }, image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&q=80&w=500' },

  // ================= DESI FOOD PORTION =================
  // Karahi
  { id: 'k-chicken', name: 'Chicken Karahi', category: 'Desi Food', subCategory: 'Karahi', prices: { half: 975, full: 1800 }, image: 'https://images.unsplash.com/photo-1603496987351-f84a3ba5ec85?q=80&w=1752&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { id: 'k-white', name: 'Chicken White Karahi', category: 'Desi Food', subCategory: 'Karahi', prices: { half: 1075, full: 1949 }, image: 'https://i.ytimg.com/vi/VxJRk7thjyQ/sddefault.jpg' },
  { id: 'k-achari', name: 'Chicken Achari Karahi', category: 'Desi Food', subCategory: 'Karahi', prices: { half: 1025, full: 1900 }, image: 'https://images.unsplash.com/photo-1708782340793-ec5f2159a689?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGNoaWNrZW4lMjBrYXJhaGl8ZW58MHx8MHx8fDA%3D' },
  
  { id: 'k-hara', name: 'Chicken Hara Masala Karahi', category: 'Desi Food', subCategory: 'Karahi', prices: { half: 1025, full: 1900 }, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSo7SMPTYX7FXH-qCrHd8s7PgzB_J1Q-VhZ3uU1ZPpfFVgoNJjOJh0t9_M&s=10' },
  { id: 'k-namkeen', name: 'Chicken Namkeen Karahi', category: 'Desi Food', subCategory: 'Karahi', prices: { half: 1125, full: 2000 }, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRGt9_MurdpBVT48HMgg0jRhtdxq6LDaTW_jyiCRIBOvUHUg7AGTiA3lM&s=10' },
  { id: 'k-desi', name: 'Desi Murgh Karahi', category: 'Desi Food', subCategory: 'Karahi', prices: { half: 2015, full: 3900 }, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDifEuDCymsYkMdtyn80QYS_CAc-CJ1L0V9GTrHOVKtLeKf6KKbZFxlYS-&s=10' },
  { id: 'k-mutton', name: 'Mutton Karahi', category: 'Desi Food', subCategory: 'Karahi', prices: { half: 1265, full: 2430 }, image: 'https://images.unsplash.com/photo-1545247181-516773cae754?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bXV0dG9uJTIwa2FyYWhpfGVufDB8fDB8fHww' },
  { id: 'k-beef', name: 'Beef Bonless Karahi', category: 'Desi Food', subCategory: 'Karahi', price: 4150, image: 'https://img.magnific.com/free-photo/delicious-goulash-ready-dinner_23-2149370899.jpg?semt=ais_test_b&w=740&q=80' },
  { id: 'k-desighee', name: 'Desi Murgh Karahi (Desi Ghee)', category: 'Desi Food', subCategory: 'Karahi', prices: { half: 2125, full: 4100 }, image: 'https://i.ytimg.com/vi/LBYTyXwBfWU/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBN77NbAU6Bnom3x9-OriaISIq2YQ' },
  { id: 'k-muttonghee', name: 'Mutton Karahi (Desi Ghee)', category: 'Desi Food', subCategory: 'Karahi', prices: { half: 2175, full: 4040 }, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxNhreRxKGW-qtEv2w5QiUSSLceisnOecPMalzcyLHgwOBSMn2puaaKaU&s=10' },

  // Handi & Tawa
  { id: 'h-modrosi', name: 'Chicken Modrosi Handi', category: 'Desi Food', subCategory: 'Handi', price: 1140, image: 'https://img.magnific.com/premium-psd/chicken-handi-isolated-transparent-background_1183522-35546.jpg?semt=ais_hybrid&w=740&q=80' },
  { id: 'h-special', name: 'Eat & Meet Special Handi', category: 'Desi Food', subCategory: 'Handi', price: 1340, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQao20lc6qd0KkROmv-V9xP2DUT4nb5tH-jF4MT64V_Obo5jY961FRoEM&s=10' },
  { id: 'h-achari', name: 'Chicken Achari Handi', category: 'Desi Food', subCategory: 'Handi', price: 1240, image: 'https://www.whiskaffair.com/wp-content/uploads/2021/01/Achari-Chicken-2-3.jpg' },
  { id: 'h-makhni', name: 'Chicken Makhni Handi', category: 'Desi Food', subCategory: 'Handi', price: 1300, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjCeefqKOFHZvwD7Th-w5MgDEpLf6sNITQOfWWB-nXSQ&s=10' },
  { id: 'h-lohori', name: 'Chicken Lohori Handi', category: 'Desi Food', subCategory: 'Handi', price: 1140, image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&q=80&w=500' },
  { id: 'h-white', name: 'Chicken White Handi', category: 'Desi Food', subCategory: 'Handi', price: 1300, image: 'https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?auto=format&fit=crop&q=80&w=500' },
  { id: 'h-jalfrezi', name: 'Chicken Jalfrezi Handi', category: 'Desi Food', subCategory: 'Handi', price: 1340, image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&q=80&w=500' },
  { id: 'h-ginger', name: 'Chicken Ginger Handi', category: 'Desi Food', subCategory: 'Handi', price: 1240, image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&q=80&w=500' },
  { id: 'h-kabab', name: 'Kabab Masala Handi', category: 'Desi Food', subCategory: 'Handi', price: 1000, image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&q=80&w=500' },
  { id: 't-leg', name: 'Tawa Leg Piece', category: 'Desi Food', subCategory: 'Tawa', price: 740, image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&q=80&w=500' },
  { id: 't-breast', name: 'Tawa Breast Piece', category: 'Desi Food', subCategory: 'Tawa', price: 840, image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&q=80&w=500' },

  // BBQ & Grill
  { id: 'bbq-chargha', name: 'Grill Chargha', category: 'Desi Food', subCategory: 'BBQ & Grill', price: 1500, image: 'https://images.unsplash.com/photo-1610057099431-d7a0e1d15d7f?auto=format&fit=crop&q=80&w=500' },
  { id: 'bbq-tikka-4', name: 'Chicken Tikka Boti (4 pcs)', category: 'Desi Food', subCategory: 'BBQ & Grill', price: 340, image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=500' },
  { id: 'bbq-malai-4', name: 'Chicken Malai Boti (4 pcs)', category: 'Desi Food', subCategory: 'BBQ & Grill', price: 440, image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=500' },
  { id: 'bbq-cheese-4', name: 'Chicken Cheese Boti (4 pcs)', category: 'Desi Food', subCategory: 'BBQ & Grill', price: 520, image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=500' },
  { id: 'bbq-samshi', name: 'Samshi Boti (4 pcs)', category: 'Desi Food', subCategory: 'BBQ & Grill', price: 470, image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=500' },
  { id: 'bbq-kastori', name: 'Kastori Boti (8 pcs)', category: 'Desi Food', subCategory: 'BBQ & Grill', price: 1040, image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=500' },
  { id: 'bbq-seekh', name: 'Chicken Seekh Kebab (1 pcs)', category: 'Desi Food', subCategory: 'BBQ & Grill', price: 210, image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&q=80&w=500' },
  { id: 'bbq-reshmai', name: 'Chicken Reshmai Kebab (1 pcs)', category: 'Desi Food', subCategory: 'BBQ & Grill', price: 260, image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&q=80&w=500' },
  { id: 'bbq-cheesekeb', name: 'Chicken Cheese Kebab (1 pcs)', category: 'Desi Food', subCategory: 'BBQ & Grill', price: 260, image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&q=80&w=500' },
  { id: 'bbq-specialk', name: 'Eat & Meet Special Kebab (1 pcs)', category: 'Desi Food', subCategory: 'BBQ & Grill', price: 280, image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&q=80&w=500' },
  { id: 'bbq-pizzakeb', name: 'Pizza Kebab (1 pcs)', category: 'Desi Food', subCategory: 'BBQ & Grill', price: 270, image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&q=80&w=500' },
  { id: 'bbq-drumstick', name: 'Drum Stick Grill (3 pcs)', category: 'Desi Food', subCategory: 'BBQ & Grill', price: 540, image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&q=80&w=500' },
  { id: 'bbq-tikkaleg', name: 'Chicken Tikka Leg Piece', category: 'Desi Food', subCategory: 'BBQ & Grill', price: 440, image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=500' },
  { id: 'bbq-tikkabreast', name: 'Chicken Tikka Breast Piece', category: 'Desi Food', subCategory: 'BBQ & Grill', price: 480, image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=500' },

  // Fish, Salads, Bar, Desserts, Beverages, Tandoor
  { id: 'fish-rahu', name: 'Rahu Fish (Per KG)', category: 'Desi Food', subCategory: 'Fish', price: 1600, image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=500' },
  { id: 'fish-grill', name: 'Rahu Grill', category: 'Desi Food', subCategory: 'Fish', price: 1500, image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=500' },
  { id: 'sal-fresh', name: 'Fresh Salad', category: 'Desi Food', subCategory: 'Special Salad', price: 130, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=500' },
  { id: 'sal-kachomar', name: 'Kachomar Salad', category: 'Desi Food', subCategory: 'Special Salad', price: 190, image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=500' },
  { id: 'sal-russian', name: 'Russian Salad', category: 'Desi Food', subCategory: 'Special Salad', price: 350, image: 'https://images.unsplash.com/photo-1551248429-40975aa4de74?auto=format&fit=crop&q=80&w=500' },
  { id: 'bar-mint', name: 'Mint Raita', category: 'Desi Food', subCategory: 'Special Bar', price: 80, image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&q=80&w=500' },
  { id: 'bar-zeera', name: 'Zeera Raita', category: 'Desi Food', subCategory: 'Special Bar', price: 100, image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&q=80&w=500' },
  { id: 'bar-afghani', name: 'Afghani Souse', category: 'Desi Food', subCategory: 'Special Bar', price: 70, image: 'https://images.unsplash.com/photo-1472911850106-07a242cddfde?auto=format&fit=crop&q=80&w=500' },
  { id: 'bar-imli', name: 'Imli Alu Bukhara Chatni', category: 'Desi Food', subCategory: 'Special Bar', price: 90, image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&q=80&w=500' },
  { id: 'des-kheer', name: 'Khoya Kheer', category: 'Desi Food', subCategory: 'Dessert', price: 250, image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=500' },
  { id: 'des-brownies', name: 'Brownies', category: 'Desi Food', subCategory: 'Dessert', price: 320, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=500' },
  { id: 'bev-reg', name: 'Regular Cold Drink', category: 'Desi Food', subCategory: 'Cold Beverage', price: 80, image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=500' },
  { id: 'bev-teen', name: 'Teen Pack', category: 'Desi Food', subCategory: 'Cold Beverage', price: 140, image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=500' },
  { id: 'bev-1.5', name: '1.5 Liter Drink', category: 'Desi Food', subCategory: 'Cold Beverage', price: 260, image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=500' },
  { id: 'bev-coke1.5', name: '1.5 Liter Coke', category: 'Desi Food', subCategory: 'Cold Beverage', price: 260, image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&q=80&w=500' },
  { id: 'bev-cokehalf', name: 'Half Liter Coke', category: 'Desi Food', subCategory: 'Cold Beverage', price: 130, image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&q=80&w=500' },
  { id: 'bev-mint', name: 'Mint Margreta', category: 'Desi Food', subCategory: 'Cold Beverage', price: 200, image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=500' },
  { id: 'bev-waterl', name: 'Mineral Water (Large)', category: 'Desi Food', subCategory: 'Cold Beverage', price: 120, image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&q=80&w=500' },
  { id: 'bev-waters', name: 'Mineral Water (Small)', category: 'Desi Food', subCategory: 'Cold Beverage', price: 60, image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&q=80&w=500' },
  { id: 'bev-lime', name: 'Fresh Lime', category: 'Desi Food', subCategory: 'Cold Beverage', price: 200, image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=500' },
  { id: 'hot-karak', name: 'Karak Chai', category: 'Desi Food', subCategory: 'Eat Meal Hot', price: 130, image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=500' },
  { id: 'hot-elaichi', name: 'Elaichi Chai', category: 'Desi Food', subCategory: 'Eat Meal Hot', price: 160, image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=500' },
  { id: 'hot-ginger', name: 'Ginger Chai', category: 'Desi Food', subCategory: 'Eat Meal Hot', price: 150, image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=500' },
  { id: 'hot-kahwa', name: 'Peshawari Kahwa', category: 'Desi Food', subCategory: 'Eat Meal Hot', price: 120, image: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&q=80&w=500' },
  { id: 'hot-doodh', name: 'Doodh Pati', category: 'Desi Food', subCategory: 'Eat Meal Hot', price: 120, image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=500' },
  { id: 'tan-roghni', name: 'Roghni Naan', category: 'Desi Food', subCategory: 'Tandoor Special', price: 70, image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=500' },
  { id: 'tan-garlic', name: 'Garlic Naan', category: 'Desi Food', subCategory: 'Tandoor Special', price: 80, image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=500' },
  { id: 'tan-kalwanji', name: 'Kalwanji Naan', category: 'Desi Food', subCategory: 'Tandoor Special', price: 80, image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=500' },
  { id: 'tan-gandhari', name: 'Gandhari Naan', category: 'Desi Food', subCategory: 'Tandoor Special', price: 160, image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=500' },
  { id: 'tan-kulcha', name: 'Kulcha', category: 'Desi Food', subCategory: 'Tandoor Special', price: 50, image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=500' },
  { id: 'tan-roti', name: 'Roti Per Person', category: 'Desi Food', subCategory: 'Tandoor Special', price: 60, image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=500' }
];

const MenuSection = ({ onAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredItems = selectedCategory === "All"
    ? menuData
    : menuData.filter(item => item.category?.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <section id="menu" className="py-20 bg-[#0f0f0f] border-t border-[#2a2421]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <span className="text-[#c85a32] font-bold tracking-widest uppercase text-xs">Curated Selection</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mt-1">OUR SIGNATURE MENU</h2>
        </div>

        {/* Portion Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {menuCategories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full text-sm font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                selectedCategory === category
                  ? 'bg-[#c85a32] text-white shadow-lg shadow-[#c85a32]/30'
                  : 'bg-[#181818] border border-[#2a2421] text-[#a0a0a0] hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[300px]">
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => (
              <div 
                key={item.id} 
                className="bg-[#181818] border border-[#2a2421] rounded-2xl overflow-hidden hover:border-[#c85a32]/55 transition-all flex flex-col group shadow-md"
              >
                <div className="relative h-52 overflow-hidden bg-black">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <span className="absolute top-3 left-3 bg-black/75 backdrop-blur-md text-[#c85a32] px-3 py-1 rounded-full text-xs font-bold border border-[#c85a32]/30 uppercase">
                    {item.subCategory}
                  </span>
                  <span className="absolute top-3 right-3 bg-black/75 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold border border-white/20 uppercase">
                    {item.category}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mt-1">{item.name}</h3>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-[#2a2421]">
                    <span className="text-lg font-black text-[#c85a32]">
                      {item.price 
                        ? `RS ${item.price}/-` 
                        : item.prices?.half 
                          ? `Half: ${item.prices.half}/- | Full: ${item.prices.full}/-` 
                          : item.prices?.s 
                            ? `S: ${item.prices.s} / M: ${item.prices.m} / L: ${item.prices.l}`
                            : `5pcs: ${item.prices['5pcs']}/- | 10pcs: ${item.prices['10pcs']}/-`
                      }
                    </span>
                    <button 
                      onClick={() => onAddToCart && onAddToCart(item)}
                      className="bg-[#c85a32] hover:bg-[#b04925] text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors shadow-md cursor-pointer"
                    >
                      + Add
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12 text-[#a0a0a0] text-sm">
              No items found in this category.
            </div>
          )}
        </div>

      </div>
    </section>
  );
};

export default MenuSection;