
// =============================================
// FreshMart — Product Catalog
// =============================================

const categories = [
  { id: "fruits-vegetables", name: "Fruits & Vegetables", icon: "🥦", image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=120&h=120&fit=crop&q=80", color: "#e8f5e9" },
  { id: "dairy-bakery",      name: "Dairy & Bakery",      icon: "🧀", image: "https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=120&h=120&fit=crop&q=80", color: "#fff8e1" },
  { id: "rice-pulses",       name: "Atta, Rice & Pulses", icon: "🌾", image: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=120&h=120&fit=crop&q=80", color: "#fff3e0" },
  { id: "snacks",            name: "Snacks & Branded",    icon: "🍪", image: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=120&h=120&fit=crop&q=80", color: "#fce4ec" },
  { id: "beverages",         name: "Beverages",           icon: "🥤", image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=120&h=120&fit=crop&q=80", color: "#e3f2fd" },
  { id: "personal-care",     name: "Personal Care",       icon: "🧴", image: "https://images.unsplash.com/photo-1556228578-dd25dbba91e3?w=120&h=120&fit=crop&q=80", color: "#f3e5f5" },
  { id: "household",         name: "Household Essentials",icon: "🧹", image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=120&h=120&fit=crop&q=80", color: "#e8eaf6" },
  { id: "baby-care",         name: "Baby Care",           icon: "👶", image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=120&h=120&fit=crop&q=80", color: "#fbe9e7" },
];

const products = [
  // --- Fruits & Vegetables ---
  { id: 1,  name: "Fresh Bananas (1 Dozen)",        price: 45,  mrp: 60,  category: "fruits-vegetables", image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300&h=300&fit=crop&q=80", rating: 4.3, reviews: 156, unit: "1 dozen",   badge: "Fresh",      featured: true,  description: "Naturally ripened bananas sourced from local farms. Rich in potassium and natural sugars for an instant energy boost. Great for smoothies and snacking." },
  { id: 2,  name: "Ripe Red Tomatoes 1kg",          price: 35,  mrp: 50,  category: "fruits-vegetables", image: "https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=300&h=300&fit=crop&q=80", rating: 4.1, reviews: 89,  unit: "1 kg",     badge: "Fresh",      featured: true,  description: "Juicy, ripe red tomatoes, perfect for curries, salads, and sauces. Farm fresh and hand picked daily." },
  { id: 3,  name: "Organic Spinach 500g",           price: 25,  mrp: 35,  category: "fruits-vegetables", image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300&h=300&fit=crop&q=80", rating: 4.5, reviews: 234, unit: "500 g",   badge: "Organic",    featured: false, description: "Tender, farm-fresh spinach leaves packed with iron, calcium, and vitamins A & C. Best for palak paneer and smoothies." },
  { id: 4,  name: "Red Onions 1kg",                 price: 40,  mrp: 55,  category: "fruits-vegetables", image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=300&h=300&fit=crop&q=80", rating: 4.0, reviews: 112, unit: "1 kg",     badge: "",           featured: false, description: "Fresh, firm red onions – an essential ingredient in every Indian kitchen for curries, biryanis, and chutneys." },
  { id: 5,  name: "Potatoes 2kg",                   price: 60,  mrp: 80,  category: "fruits-vegetables", image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=300&h=300&fit=crop&q=80", rating: 4.2, reviews: 178, unit: "2 kg",     badge: "Best Value", featured: false, description: "Farm-fresh potatoes ideal for sabzi, biryani, and fries. Washed and ready to cook." },

  // --- Dairy & Bakery ---
  { id: 6,  name: "Amul Taza Toned Milk 1L",        price: 56,  mrp: 60,  category: "dairy-bakery",      image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=300&h=300&fit=crop&q=80", rating: 4.3, reviews: 189, unit: "1 L",     badge: "Popular",    featured: true,  description: "Fresh and pure toned milk from Amul. Rich in calcium and protein. Ideal for chai, curds, and paneer making." },
  { id: 7,  name: "Amul Butter Unsalted 100g",      price: 52,  mrp: 60,  category: "dairy-bakery",      image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300&h=300&fit=crop&q=80", rating: 4.6, reviews: 345, unit: "100 g",   badge: "Bestseller", featured: true,  description: "Rich and creamy Amul butter made from fresh cream. Perfect for spreading on bread, cooking, and baking." },
  { id: 8,  name: "Mother Dairy Paneer 200g",       price: 89,  mrp: 100, category: "dairy-bakery",      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300&h=300&fit=crop&q=80", rating: 4.4, reviews: 267, unit: "200 g",   badge: "Fresh",      featured: false, description: "Soft, fresh paneer made from pure cow's milk. High in protein. Perfect for paneer butter masala, tikka, and more." },
  { id: 9,  name: "Britannia Whole Wheat Bread",    price: 42,  mrp: 48,  category: "dairy-bakery",      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300&h=300&fit=crop&q=80", rating: 4.2, reviews: 78,  unit: "400 g",   badge: "Fresh",      featured: false, description: "Soft, fresh whole wheat bread with the goodness of fiber. Baked daily for maximum freshness." },

  // --- Atta, Rice & Pulses ---
  { id: 10, name: "Daawat Rozana Basmati Rice 5kg", price: 649, mrp: 750, category: "rice-pulses",       image: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=300&h=300&fit=crop&q=80", rating: 4.5, reviews: 234, unit: "5 kg",    badge: "Bestseller", featured: true,  description: "Premium long-grain basmati rice with authentic aroma and superior taste. Ideal for biryani and pulao." },
  { id: 11, name: "Aashirvaad Whole Wheat Atta 5kg",price: 249, mrp: 285, category: "rice-pulses",       image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=300&h=300&fit=crop&q=80", rating: 4.4, reviews: 567, unit: "5 kg",    badge: "Popular",    featured: true,  description: "100% whole wheat atta with natural fiber content. Makes soft, healthy rotis that your family will love." },
  { id: 12, name: "Tata Sampann Yellow Moong Dal 1kg",price:115,mrp: 130, category: "rice-pulses",       image: "https://images.unsplash.com/photo-1585664811087-47f65abbad64?w=300&h=300&fit=crop&q=80", rating: 4.3, reviews: 145, unit: "1 kg",    badge: "",           featured: false, description: "Premium yellow moong dal, rich in plant protein and fiber. Cooks fast and tastes great." },

  // --- Snacks & Branded ---
  { id: 13, name: "Haldiram's Bhujia Sev 400g",     price: 85,  mrp: 100, category: "snacks",            image: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=300&h=300&fit=crop&q=80", rating: 4.2, reviews: 98,  unit: "400 g",   badge: "Popular",    featured: true,  description: "Classic crispy bhujia sev with authentic Bikaner spices. The perfect evening snack for the whole family." },
  { id: 14, name: "Kellogg's Corn Flakes 500g",     price: 190, mrp: 210, category: "snacks",            image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=300&fit=crop&q=80", rating: 4.4, reviews: 156, unit: "500 g",   badge: "Bestseller", featured: true,  description: "Crispy corn flakes fortified with iron, B vitamins and folic acid. Start your day right!" },
  { id: 15, name: "Maggi 2-Minute Noodles 4-Pack",  price: 60,  mrp: 72,  category: "snacks",            image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=300&h=300&fit=crop&q=80", rating: 4.5, reviews: 789, unit: "4 packs", badge: "Popular",    featured: false, description: "India's favourite instant noodles, ready in just 2 minutes. With the iconic masala taste." },
  { id: 16, name: "Lay's Classic Salted Chips 100g",price: 30,  mrp: 35,  category: "snacks",            image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=300&h=300&fit=crop&q=80", rating: 4.3, reviews: 234, unit: "100 g",   badge: "",           featured: false, description: "Thin, crispy potato chips with a classic salted flavour. Great for movie nights and snacking." },

  // --- Beverages ---
  { id: 17, name: "Bisleri Mineral Water 1L",       price: 20,  mrp: 20,  category: "beverages",         image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=300&h=300&fit=crop&q=80", rating: 4.0, reviews: 45,  unit: "1 L",    badge: "",           featured: false, description: "Pure, safe mineral water sourced from natural mountain springs. Packaged hygienically." },
  { id: 18, name: "Tropicana Mixed Fruit Juice 1L", price: 99,  mrp: 120, category: "beverages",         image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=300&h=300&fit=crop&q=80", rating: 4.3, reviews: 234, unit: "1 L",    badge: "Popular",    featured: true,  description: "100% real fruit juice with no added sugar or preservatives. Packed with vitamins and natural goodness." },
  { id: 19, name: "Nescafé Classic Coffee 50g",     price: 149, mrp: 175, category: "beverages",         image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=300&h=300&fit=crop&q=80", rating: 4.6, reviews: 312, unit: "50 g",   badge: "Bestseller", featured: false, description: "Rich and aromatic instant coffee for a perfect cup every time. The taste of real roasted coffee." },

  // --- Cooking Oil ---
  { id: 20, name: "Saffola Gold Refined Oil 1L",    price: 135, mrp: 150, category: "snacks",            image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=300&h=300&fit=crop&q=80", rating: 4.6, reviews: 312, unit: "1 L",    badge: "Bestseller", featured: true,  description: "Premium blended edible oil with the goodness of rice bran and corn oil. Heart-healthy cooking." },

  // --- Personal Care ---
  { id: 21, name: "Dove Body Lotion 200ml",         price: 175, mrp: 210, category: "personal-care",     image: "https://images.unsplash.com/photo-1556228578-dd25dbba91e3?w=300&h=300&fit=crop&q=80", rating: 4.5, reviews: 189, unit: "200 ml",  badge: "Popular",    featured: false, description: "Nourishing body lotion enriched with moisturising milk and Vitamin E. Leaves skin soft and smooth all day." },
  { id: 22, name: "Colgate MaxFresh Toothpaste 150g",price: 95, mrp: 110, category: "personal-care",     image: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=300&h=300&fit=crop&q=80", rating: 4.4, reviews: 234, unit: "150 g",   badge: "",           featured: false, description: "Mint-flavored toothpaste for a long-lasting fresh breath and strong, healthy teeth." },

  // --- Household ---
  { id: 23, name: "Surf Excel Matic Powder 2kg",    price: 349, mrp: 399, category: "household",         image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop&q=80", rating: 4.3, reviews: 167, unit: "2 kg",    badge: "Popular",    featured: false, description: "Front-load washing powder for clean, stain-free clothes. Removes tough stains in just one wash." },
  { id: 24, name: "Lizol Disinfectant Floor Cleaner 1L",price:189,mrp:220,category: "household",         image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=300&h=300&fit=crop&q=80", rating: 4.4, reviews: 234, unit: "1 L",    badge: "",           featured: false, description: "Kills 99.9% germs on contact. Leaves your floor sparkling clean with a pleasant fragrance." },

  // --- Baby Care ---
  { id: 25, name: "Pampers Baby Diapers (30 pcs)",  price: 549, mrp: 649, category: "baby-care",         image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=300&h=300&fit=crop&q=80", rating: 4.6, reviews: 345, unit: "30 pcs",  badge: "Bestseller", featured: false, description: "Ultra-soft diapers with 12-hour dryness protection for your baby's ultimate comfort and wellbeing." },
  { id: 26, name: "Johnson's Baby Powder 200g",     price: 135, mrp: 155, category: "baby-care",         image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=300&h=300&fit=crop&q=80", rating: 4.5, reviews: 178, unit: "200 g",   badge: "Popular",    featured: false, description: "Gentle, clinically tested baby powder to keep your baby's delicate skin fresh, dry and comfortable." },
];

// Helper: get products by category
function getProductsByCategory(categoryId) {
  return products.filter(p => p.category === categoryId);
}

// Helper: get featured products
function getFeaturedProducts() {
  return products.filter(p => p.featured);
}

// Helper: get product by id
function getProductById(id) {
  return products.find(p => p.id === parseInt(id));
}

// Helper: get discount percentage
function getDiscount(price, mrp) {
  if (!mrp || mrp <= price) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}
