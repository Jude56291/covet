/**
 * Storefront demo catalog, taken from the Home.dc.html mockup.
 * Home sections are derived from real fields (featured flag, sold count, rating,
 * age, campaigns), so this data reproduces the mockup's merchandising.
 */

export type DepartmentSeed = {
  name: string;
  slug: string;
  groups: Array<{ title: string; items: string[] }>;
};

export const DEPARTMENTS: DepartmentSeed[] = [
  { name: "Women's Fashion", slug: "womens-fashion", groups: [
    { title: "Clothing", items: ["Dresses", "Tops & Blouses", "Knitwear", "Jeans", "Skirts", "Activewear"] },
    { title: "Footwear", items: ["Heels", "Flats", "Sneakers", "Boots", "Sandals"] },
    { title: "Bags", items: ["Totes", "Crossbody", "Clutches", "Backpacks"] },
    { title: "Jewelry", items: ["Necklaces", "Earrings", "Rings", "Bracelets"] },
    { title: "Accessories", items: ["Sunglasses", "Scarves", "Belts", "Watches"] },
  ]},
  { name: "Men's Fashion", slug: "mens-fashion", groups: [
    { title: "Watches", items: ["Sports Watches", "Business Watches", "Smart Watches"] },
    { title: "Clothing", items: ["Shirts", "T-Shirts", "Hoodies", "Sweaters", "Jeans", "Pants"] },
    { title: "Footwear", items: ["Shoes", "Boots", "Sneakers", "Loafers", "Sandals"] },
    { title: "Bags & Wallets", items: ["Backpacks", "Business Bags", "Wallets"] },
    { title: "Eyewear", items: ["Eyeglasses", "Sunglasses"] },
  ]},
  { name: "Phones & Gadgets", slug: "phones-gadgets", groups: [
    { title: "Smartphones", items: ["iPhone", "Samsung Galaxy", "Google Pixel", "OnePlus"] },
    { title: "Wearables", items: ["Smartwatches", "Fitness Bands", "Earbuds"] },
    { title: "Accessories", items: ["Cases & Covers", "Chargers", "Power Banks", "Cables"] },
    { title: "Tablets", items: ["iPad", "Android Tablets", "E-Readers"] },
  ]},
  { name: "Electronics", slug: "electronics", groups: [
    { title: "Computers", items: ["Laptops", "Desktops", "Monitors", "Keyboards & Mice"] },
    { title: "Audio", items: ["Headphones", "Speakers", "Soundbars", "Microphones"] },
    { title: "TV & Home", items: ["Smart TVs", "Streaming Devices", "Projectors"] },
    { title: "Storage", items: ["SSDs", "Hard Drives", "USB Hubs", "Memory Cards"] },
  ]},
  { name: "Health & Beauty", slug: "health-beauty", groups: [
    { title: "Skincare", items: ["Moisturizers", "Serums", "Cleansers", "Sunscreen"] },
    { title: "Makeup", items: ["Face", "Eyes", "Lips", "Brushes"] },
    { title: "Hair Care", items: ["Shampoo", "Treatments", "Styling Tools"] },
    { title: "Wellness", items: ["Vitamins", "Supplements", "Fragrance"] },
  ]},
  { name: "Home & Kitchen", slug: "home-kitchen", groups: [
    { title: "Kitchen", items: ["Cookware", "Small Appliances", "Bakeware", "Utensils"] },
    { title: "Dining", items: ["Dinnerware", "Glassware", "Cutlery"] },
    { title: "Bedding", items: ["Sheet Sets", "Duvets", "Pillows"] },
    { title: "Decor", items: ["Lighting", "Rugs", "Wall Art", "Storage"] },
  ]},
  { name: "Kid's Fashion", slug: "kids-fashion", groups: [
    { title: "Clothing", items: ["Tops", "Dresses", "Outerwear", "Sleepwear"] },
    { title: "Footwear", items: ["Sneakers", "Sandals", "Boots"] },
    { title: "Baby", items: ["Bodysuits", "Rompers", "Accessories"] },
  ]},
  { name: "Books & Stationery", slug: "books-stationery", groups: [
    { title: "Books", items: ["Fiction", "Non-Fiction", "Children's", "Comics & Manga"] },
    { title: "Stationery", items: ["Notebooks", "Pens", "Planners", "Art Supplies"] },
    { title: "Office", items: ["Desk Organizers", "Folders", "Calendars"] },
  ]},
  { name: "Sports & Outdoor", slug: "sports-outdoor", groups: [
    { title: "Fitness", items: ["Weights", "Yoga", "Cardio", "Apparel"] },
    { title: "Outdoor", items: ["Camping", "Hiking", "Cycling", "Water Sports"] },
    { title: "Team Sports", items: ["Football", "Basketball", "Tennis"] },
  ]},
  { name: "Grocery", slug: "grocery", groups: [
    { title: "Pantry", items: ["Snacks", "Beverages", "Breakfast", "Cooking Essentials"] },
    { title: "Fresh", items: ["Coffee & Tea", "Chocolate", "Organic"] },
    { title: "Household", items: ["Cleaning", "Paper Goods", "Laundry"] },
  ]},
];

export const BRANDS = ["Sony", "Samsung", "Apple", "Bose", "Nike", "Dyson", "Logitech", "Anker", "Le Creuset", "Ray-Ban"];

export type VendorSeed = {
  slug: string;
  storeName: string;
  owner: string;
  tagline: string;
  rating: number;
  reviewCount: number;
};

export const VENDORS: VendorSeed[] = [
  { slug: "hanover-electronics", storeName: "Hanover Electronics", owner: "Daniel Reyes", tagline: "Premium electronics", rating: 4.9, reviewCount: 1204 },
  { slug: "beauty-loft", storeName: "Beauty Loft", owner: "Priya Raman", tagline: "Skincare & cosmetics", rating: 4.8, reviewCount: 894 },
  { slug: "marchetti", storeName: "Marchetti", owner: "Luca Marchetti", tagline: "Italian leather goods", rating: 4.9, reviewCount: 512 },
  { slug: "home-atelier", storeName: "Home Atelier", owner: "Hannah Brooks", tagline: "Kitchen & living", rating: 4.7, reviewCount: 640 },
  { slug: "peak-outdoors", storeName: "Peak Outdoors", owner: "Marcus Hale", tagline: "Gear & apparel", rating: 4.8, reviewCount: 388 },
  { slug: "technova", storeName: "TechNova", owner: "Aiko Tanaka", tagline: "Phones & accessories", rating: 4.6, reviewCount: 486 },
];

/**
 * [title, vendorSlug, departmentSlug, brand|null, price, compareAt|null, rating, reviews, sold, ageDays, featured?]
 * ageDays: how long ago the product was listed (drives New Arrivals / Latest).
 */
type Row = [string, string, string, string | null, number, number | null, number, number, number, number, boolean?];

export const PRODUCTS: Row[] = [
  // Flash deal
  ["iPhone 15 Pro Max 256GB", "technova", "phones-gadgets", "Apple", 1149, 1299, 4.9, 842, 1840, 120],
  ["Dyson Airwrap Complete Styler", "beauty-loft", "health-beauty", "Dyson", 549, 599, 4.8, 318, 960, 140],
  ["Marc Jacobs Leather Tote Bag", "marchetti", "womens-fashion", null, 289, 380, 4.4, 96, 310, 95],
  ["Samsung Galaxy S24 Ultra", "hanover-electronics", "phones-gadgets", "Samsung", 1099, 1199, 4.8, 512, 1420, 110],
  ["Bose QuietComfort Ultra Headphones", "hanover-electronics", "electronics", "Bose", 379, 429, 4.8, 264, 880, 130],

  // Featured
  ["Aesop Resurrection Hand Cream", "beauty-loft", "health-beauty", null, 41, null, 5.0, 128, 720, 160, true],
  ["Longchamp Le Pliage Tote", "marchetti", "womens-fashion", null, 145, null, 4.4, 210, 640, 150, true],
  ["Garmin Venu 3 Smartwatch", "technova", "phones-gadgets", null, 399, 449, 4.7, 176, 530, 100, true],
  ["Apple Watch Series 9 GPS", "hanover-electronics", "phones-gadgets", "Apple", 429, null, 4.8, 388, 1210, 125, true],
  ["Samsung Galaxy Tab S9", "technova", "phones-gadgets", "Samsung", 799, 899, 4.7, 142, 410, 60, true],
  ["Vitamix A3500 Blender", "home-atelier", "home-kitchen", null, 549, null, 4.5, 233, 390, 170, true],

  // Featured deals
  ["Anker 737 Power Bank", "technova", "phones-gadgets", "Anker", 89, 129, 4.6, 410, 1150, 90],
  ["Nike Pegasus 41 Running Shoes", "peak-outdoors", "sports-outdoor", "Nike", 118, 150, 4.8, 388, 2400, 80],
  ["Herschel Little America Backpack", "peak-outdoors", "sports-outdoor", null, 64, 90, 4.6, 205, 870, 115],
  ["Ember Travel Mug 2", "home-atelier", "home-kitchen", null, 149, 199, 4.5, 162, 450, 105],
  ["JBL Flip 6 Speaker", "hanover-electronics", "electronics", null, 99, 129, 4.7, 298, 990, 135],

  // Deal of the day
  ["18K Gold Diamond Pendant Necklace", "marchetti", "womens-fashion", null, 1680, 2100, 4.9, 64, 120, 75],

  // Latest products (listed 2–4 weeks ago)
  ["Logitech MX Master 3S Mouse", "technova", "electronics", "Logitech", 99, null, 4.8, 210, 760, 15],
  ["Keychron K8 Pro Keyboard", "technova", "electronics", null, 119, null, 4.4, 88, 260, 17],
  ["Anker USB-C 7-in-1 Hub", "technova", "electronics", "Anker", 45, null, 4.7, 132, 540, 19],
  ["Sonos Era 100 Speaker", "hanover-electronics", "electronics", null, 249, null, 4.8, 96, 310, 21],
  ["Baseus 65W GaN Charger", "technova", "phones-gadgets", null, 39, 49, 4.3, 300, 820, 23],
  ["Ugreen Aluminum Laptop Stand", "home-atelier", "electronics", null, 34, null, 4.4, 76, 290, 25],
  ["Twelve South BookArc Stand", "technova", "electronics", null, 59, null, 4.8, 41, 130, 27],
  ["Satechi Eco Leather Desk Mat", "home-atelier", "electronics", null, 29, null, 4.3, 58, 210, 29],

  // New arrivals (listed this week)
  ["On Cloudmonster Sneakers", "peak-outdoors", "sports-outdoor", null, 170, null, 4.8, 42, 90, 1],
  ["Le Creuset Dutch Oven 5.5qt", "home-atelier", "home-kitchen", "Le Creuset", 380, null, 5.0, 88, 140, 2],
  ["Ray-Ban Wayfarer Classic", "marchetti", "mens-fashion", "Ray-Ban", 161, null, 4.8, 120, 180, 3],
  ["Stanley Quencher 40oz Tumbler", "home-atelier", "home-kitchen", null, 45, null, 4.4, 210, 2600, 4],
  ["Patagonia Nano Puff Jacket", "peak-outdoors", "sports-outdoor", null, 239, null, 4.8, 64, 110, 5],

  // Best selling / top rated
  ["iPhone 15 Pro 128GB", "technova", "phones-gadgets", "Apple", 999, null, 4.8, 842, 3100, 140],
  ["AirPods Pro 2 USB-C", "hanover-electronics", "electronics", "Apple", 249, null, 4.9, 1204, 2900, 150],
  ["Sony WH-1000XM5 Headphones", "hanover-electronics", "electronics", "Sony", 328, 399, 5.0, 214, 1300, 160],
  ["Kindle Paperwhite 16GB", "technova", "books-stationery", null, 149, null, 5.0, 512, 1700, 180],

  // Women's fashion
  ["Reformation Kourtney Midi Dress", "marchetti", "womens-fashion", null, 218, null, 4.4, 64, 190, 60],
  ["Everlane Cashmere Crew", "marchetti", "womens-fashion", null, 130, null, 4.8, 88, 260, 70],
  ["Adidas Samba OG Sneakers", "peak-outdoors", "womens-fashion", null, 100, null, 4.8, 320, 1600, 85],
  ["Coach Willow Shoulder Tote", "marchetti", "womens-fashion", null, 350, null, 4.7, 42, 120, 90],
  ["Mejuri Bold Gold Hoops", "marchetti", "womens-fashion", null, 120, null, 4.8, 156, 540, 100],

  // Phones & gadgets
  ["iPhone 15 128GB", "technova", "phones-gadgets", "Apple", 799, null, 4.8, 512, 1900, 145],
  ["Google Pixel 8 Pro", "technova", "phones-gadgets", null, 899, null, 4.7, 188, 640, 135],
  ["Samsung Galaxy S24", "hanover-electronics", "phones-gadgets", "Samsung", 799, null, 4.8, 264, 980, 112],
  ["Nothing Phone (2)", "technova", "phones-gadgets", null, 599, null, 4.3, 96, 280, 128],
  ["OnePlus 12 5G", "technova", "phones-gadgets", null, 699, null, 4.6, 142, 420, 118],

  // Health & beauty
  ["CeraVe Moisturizing Cream", "beauty-loft", "health-beauty", null, 16, null, 4.9, 640, 1980, 190],
  ["The Ordinary Niacinamide 10% + Zinc 1%", "beauty-loft", "health-beauty", null, 12, null, 4.8, 1204, 2200, 200],
  ["Olaplex No.3 Hair Perfector", "beauty-loft", "health-beauty", null, 30, null, 4.7, 388, 1250, 175],
  ["La Roche-Posay Anthelios SPF50 Sunscreen", "beauty-loft", "health-beauty", null, 20, null, 4.8, 210, 890, 165],
  ["Sol de Janeiro Cheirosa 62 Mist", "beauty-loft", "health-beauty", null, 38, null, 4.7, 156, 610, 155],

  // Electronics
  ["MacBook Air M3 13\"", "hanover-electronics", "electronics", "Apple", 1099, 1199, 4.9, 320, 860, 95],
  ["iPad Air 11\" M2", "hanover-electronics", "electronics", "Apple", 599, null, 4.8, 188, 720, 105],
  ["LG C4 48\" OLED TV", "hanover-electronics", "electronics", null, 1299, null, 4.8, 96, 210, 115],
  ["AirPods Max USB-C", "hanover-electronics", "electronics", "Apple", 549, null, 4.7, 142, 380, 125],
  ["Samsung T7 Portable SSD 1TB", "technova", "electronics", "Samsung", 89, 109, 4.8, 512, 1500, 135],

  // Home & kitchen
  ["KitchenAid Artisan Stand Mixer", "home-atelier", "home-kitchen", null, 449, null, 4.9, 264, 700, 210],
  ["Ninja CREAMi Ice Cream Maker", "home-atelier", "home-kitchen", null, 199, null, 4.7, 388, 1100, 120],
  ["Lodge Cast Iron Skillet 12\"", "home-atelier", "home-kitchen", null, 25, null, 4.8, 1204, 1950, 220],
  ["Brooklinen Luxe Core Sheet Set", "home-atelier", "home-kitchen", null, 179, null, 4.7, 156, 430, 145],
  ["Simplehuman Sensor Trash Can", "home-atelier", "home-kitchen", null, 200, null, 4.4, 88, 260, 155],

  // Men's fashion
  ["Carhartt WIP Detroit Jacket", "peak-outdoors", "mens-fashion", null, 178, null, 4.7, 96, 280, 65],
  ["Levi's 501 Original Jeans", "peak-outdoors", "mens-fashion", null, 98, null, 4.8, 640, 1750, 230],
  ["Common Projects Achilles Low", "marchetti", "mens-fashion", null, 425, null, 4.8, 42, 110, 80],
  ["Timex Weekender 40mm Watch", "marchetti", "mens-fashion", null, 55, 69, 4.4, 210, 720, 140],
  ["Bellroy Slim Sleeve Wallet", "marchetti", "mens-fashion", null, 89, null, 4.8, 156, 510, 150],

  // Kid's fashion
  ["Mini Rodini Organic Print Tee", "marchetti", "kids-fashion", null, 34, null, 4.8, 42, 140, 55],
  ["Veja Small V-10 Kids Sneakers", "peak-outdoors", "kids-fashion", null, 75, null, 4.8, 88, 260, 70],
  ["Petit Bateau Smocked Dress", "marchetti", "kids-fashion", null, 45, null, 4.7, 64, 190, 85],
  ["Patagonia Kids Retro-X Fleece", "peak-outdoors", "kids-fashion", null, 69, null, 4.8, 120, 380, 95],
  ["Melissa Mini Possession Sandals", "marchetti", "kids-fashion", null, 50, null, 4.4, 96, 300, 105],
];

/** Campaign line-ups (by product title). */
export const FLASH_DEAL = [
  "iPhone 15 Pro Max 256GB",
  "Dyson Airwrap Complete Styler",
  "Marc Jacobs Leather Tote Bag",
  "Samsung Galaxy S24 Ultra",
  "Bose QuietComfort Ultra Headphones",
];
export const FEATURED_DEALS = [
  "Anker 737 Power Bank",
  "Nike Pegasus 41 Running Shoes",
  "Herschel Little America Backpack",
  "Ember Travel Mug 2",
  "JBL Flip 6 Speaker",
];
export const DEAL_OF_DAY = { title: "18K Gold Diamond Pendant Necklace", quantityTotal: 80, quantitySold: 32 };
