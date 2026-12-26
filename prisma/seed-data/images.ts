/**
 * Demo product photos from Unsplash (free under the Unsplash License — commercial use
 * allowed, no permission needed). They are representative stock photos of the product
 * TYPE, not the exact branded product. Images are hotlinked from images.unsplash.com as
 * Unsplash's guidelines ask; nothing is downloaded into the repo.
 *
 * Key: product title (as in catalog.ts). `page` is the photo's Unsplash page, kept for
 * attribution. Products without an entry keep the striped placeholder until a seller
 * uploads real photos. Photos that visibly show a different branded device (e.g. an
 * Apple HomePod for a Sonos speaker) are deliberately not used.
 */
export const PRODUCT_PHOTOS: Record<string, { id: string; page: string }> = {
  // Phones
  "iPhone 15 Pro Max 256GB": { id: "1592750475338-74b7b21085ab", page: "https://unsplash.com/photos/DV0mB2uJM34" },
  "iPhone 15 128GB": { id: "1591337676887-a217a6970a8a", page: "https://unsplash.com/photos/OxvlDO8RwKg" },
  "Samsung Galaxy S24 Ultra": { id: "1592890288564-76628a30a657", page: "https://unsplash.com/photos/wK-elt11pF0" },
  "Samsung Galaxy S24": { id: "1510557880182-3d4d3cba35a5", page: "https://unsplash.com/photos/A6JxK37IlPo" },
  "Google Pixel 8 Pro": { id: "1598327105666-5b89351aff97", page: "https://unsplash.com/photos/Uae7ouMw91A" },
  "Nothing Phone (2)": { id: "1634403665481-74948d815f03", page: "https://unsplash.com/photos/_HB3Y1wGlxw" },
  "OnePlus 12 5G": { id: "1511707171634-5f897ff02aa9", page: "https://unsplash.com/photos/xsGxhtAsfSA" },

  // Audio
  "Bose QuietComfort Ultra Headphones": { id: "1618366712010-f4ae9c647dcb", page: "https://unsplash.com/photos/lUMj2Zv5HUE" },
  "Sony WH-1000XM5 Headphones": { id: "1505740106531-4243f3831c78", page: "https://unsplash.com/photos/dBwadhWa-lI" },
  "AirPods Max USB-C": { id: "1583394838336-acd977736f90", page: "https://unsplash.com/photos/LSNJ-pltdu8" },
  "AirPods Pro 2 USB-C": { id: "1606841837239-c5a1a4a07af7", page: "https://unsplash.com/photos/Mc5EwlPC3zA" },
  "JBL Flip 6 Speaker": { id: "1608043152269-423dbba4e7e1", page: "https://unsplash.com/photos/g5Y5kjOwGwQ" },

  // Wearables & tablets
  "Garmin Venu 3 Smartwatch": { id: "1624096104992-9b4fa3a279dd", page: "https://unsplash.com/photos/O43D6CYzxqM" },
  "Apple Watch Series 9 GPS": { id: "1609096458733-95b38583ac4e", page: "https://unsplash.com/photos/3_PaUEEcwMc" },
  "Samsung Galaxy Tab S9": { id: "1604399852419-f67ee7d5f2ef", page: "https://unsplash.com/photos/aeSSYYWY27w" },
  "iPad Air 11\" M2": { id: "1561154464-82e9adf32764", page: "https://unsplash.com/photos/hLgYtX0rPgw" },
  "Kindle Paperwhite 16GB": { id: "1625864667534-aa5208d45a87", page: "https://unsplash.com/photos/ipgtlzD86O4" },

  // Computing
  "MacBook Air M3 13\"": { id: "1785245560368-f6d715956e5d", page: "https://unsplash.com/photos/tsyO2_Q-kTU" },
  "Logitech MX Master 3S Mouse": { id: "1527864550417-7fd91fc51a46", page: "https://unsplash.com/photos/ZtxED1cpB1E" },
  "Keychron K8 Pro Keyboard": { id: "1760708551859-6559dc9640b8", page: "https://unsplash.com/photos/2BmIqyTdW-I" },
  "Baseus 65W GaN Charger": { id: "1627886107121-b7daaede3974", page: "https://unsplash.com/photos/WM5dFDWVrm8" },
  "Anker 737 Power Bank": { id: "1613070541337-b40942ee6527", page: "https://unsplash.com/photos/2CehLl3d8Ak" },
  "LG C4 48\" OLED TV": { id: "1560169897-fc0cdbdfa4d5", page: "https://unsplash.com/photos/EOQhsfFBhRk" },

  // Beauty
  "CeraVe Moisturizing Cream": { id: "1763503834047-ac85c4105c0b", page: "https://unsplash.com/photos/VRnf9ErHwUE" },
  "The Ordinary Niacinamide 10% + Zinc 1%": { id: "1580870069867-74c57ee1bb07", page: "https://unsplash.com/photos/_42NKYROG7g" },
  "La Roche-Posay Anthelios SPF50 Sunscreen": { id: "1620916566398-39f1143ab7be", page: "https://unsplash.com/photos/p3O5f4u95Lo" },
  "Sol de Janeiro Cheirosa 62 Mist": { id: "1615397349754-cfa2066a298e", page: "https://unsplash.com/photos/51sGDpm5S78" },
  "Aesop Resurrection Hand Cream": { id: "1608571423902-eed4a5ad8108", page: "https://unsplash.com/photos/Mxy5gokl8mE" },
  "Olaplex No.3 Hair Perfector": { id: "1629198688000-71f23e745b6e", page: "https://unsplash.com/photos/nwOip8AOZz0" },

  // Bags & accessories
  "Marc Jacobs Leather Tote Bag": { id: "1614179689702-355944cd0918", page: "https://unsplash.com/photos/CtOA9wbFAdQ" },
  "Longchamp Le Pliage Tote": { id: "1584917865442-de89df76afd3", page: "https://unsplash.com/photos/oCXVxwTFwqE" },
  "Coach Willow Shoulder Tote": { id: "1598532163257-ae3c6b2524b6", page: "https://unsplash.com/photos/tcVH_BwHtrc" },
  "Herschel Little America Backpack": { id: "1553062407-98eeb64c6a62", page: "https://unsplash.com/photos/_H0fjILH5Vw" },
  "18K Gold Diamond Pendant Necklace": { id: "1569397288884-4d43d6738fbd", page: "https://unsplash.com/photos/y2ErhoE92KA" },
  "Mejuri Bold Gold Hoops": { id: "1617038220319-276d3cfab638", page: "https://unsplash.com/photos/5ngCICAXiH0" },
  "Ray-Ban Wayfarer Classic": { id: "1584036553516-bf83210aa16c", page: "https://unsplash.com/photos/lSl94SZHRgA" },
  "Timex Weekender 40mm Watch": { id: "1620625515032-6ed0c1790c75", page: "https://unsplash.com/photos/LWPPpkn6NEQ" },

  // Clothing
  "Everlane Cashmere Crew": { id: "1621198059871-0d5f9b449233", page: "https://unsplash.com/photos/xEraWP_ZRGU" },
  "Levi's 501 Original Jeans": { id: "1593030761757-71fae45fa0e7", page: "https://unsplash.com/photos/ItqFmSxKnIg" },
  "Carhartt WIP Detroit Jacket": { id: "1591047139829-d91aecb6caea", page: "https://unsplash.com/photos/Fg15LdqpWrs" },
  "Patagonia Nano Puff Jacket": { id: "1706765779494-2705542ebe74", page: "https://unsplash.com/photos/92_tCTr9rtw" },

  // Footwear
  "Nike Pegasus 41 Running Shoes": { id: "1542291026-7eec264c27ff", page: "https://unsplash.com/photos/164_6wVEHfI" },
  "On Cloudmonster Sneakers": { id: "1600269452121-4f2416e55c28", page: "https://unsplash.com/photos/SD9Jyl1xNQ4" },
  "Adidas Samba OG Sneakers": { id: "1525966222134-fcfa99b8ae77", page: "https://unsplash.com/photos/a-QH9MAAVNI" },
  "Common Projects Achilles Low": { id: "1608231387042-66d1773070a5", page: "https://unsplash.com/photos/NUoPWImmjCU" },
  "Veja Small V-10 Kids Sneakers": { id: "1560769629-975ec94e6a86", page: "https://unsplash.com/photos/dwKiHoqqxk8" },

  // Home & kitchen
  "Vitamix A3500 Blender": { id: "1570222094114-d054a817e56b", page: "https://unsplash.com/photos/ZN_86cZrSN0" },
  "Le Creuset Dutch Oven 5.5qt": { id: "1584990347163-2b86b71390d6", page: "https://unsplash.com/photos/eVpzgSTL6nk" },
  "Lodge Cast Iron Skillet 12\"": { id: "1518291344630-4857135fb581", page: "https://unsplash.com/photos/seDjj4dmC9s" },

  // Previously placeholders (picked after visual review)
  "iPhone 15 Pro 128GB": { id: "1710023038502-ba80a70a9f53", page: "https://unsplash.com/photos/LunVPm34ly4" },
  "Sonos Era 100 Speaker": { id: "1561558834-3b6b2aa22b6a", page: "https://unsplash.com/photos/SIhZLsmNxkA" },
  "Dyson Airwrap Complete Styler": { id: "1727364438136-6edc10ef0a52", page: "https://unsplash.com/photos/O4rT7zAi4ro" },
  "Samsung T7 Portable SSD 1TB": { id: "1615512064903-0eb7d620bf45", page: "https://unsplash.com/photos/lBafubVUkDo" },
  "Anker USB-C 7-in-1 Hub": { id: "1796785961529-4bf9221b22c3", page: "https://unsplash.com/photos/dEGZ6soVqBc" },
  "Ugreen Aluminum Laptop Stand": { id: "1629317480826-910f729d1709", page: "https://unsplash.com/photos/iTUZ7VcJI8M" },
  "Twelve South BookArc Stand": { id: "1575399545768-5f1840c1312d", page: "https://unsplash.com/photos/lWlJLgJoq68" },
  "Satechi Eco Leather Desk Mat": { id: "1510519138101-570d1dca3d66", page: "https://unsplash.com/photos/OVbeSXRk_9E" },
  "KitchenAid Artisan Stand Mixer": { id: "1693875161668-5c4ae0f2bf20", page: "https://unsplash.com/photos/1B7sCkW8g14" },
  "Ninja CREAMi Ice Cream Maker": { id: "1597249536924-b226b1a1259d", page: "https://unsplash.com/photos/dIs-MqalSSE" },
  "Stanley Quencher 40oz Tumbler": { id: "1789276392869-8103c256a501", page: "https://unsplash.com/photos/cw78QJcjG-4" },
  "Ember Travel Mug 2": { id: "1777500301273-b73640dc490e", page: "https://unsplash.com/photos/j1CBL_jY3uY" },
  "Brooklinen Luxe Core Sheet Set": { id: "1635594202056-9ea3b497e5c0", page: "https://unsplash.com/photos/3AvEi1EoIyM" },
  "Simplehuman Sensor Trash Can": { id: "1775548605428-670aae7ab9e3", page: "https://unsplash.com/photos/U2b8vaj_Dto" },
  "Bellroy Slim Sleeve Wallet": { id: "1624538000860-24716b9050f2", page: "https://unsplash.com/photos/LBKDJI8Ernw" },
  "Reformation Kourtney Midi Dress": { id: "1789110853239-56a3f1f2142e", page: "https://unsplash.com/photos/mqQAwtYXd0s" },
  "Mini Rodini Organic Print Tee": { id: "1622290291468-a28f7a7dc6a8", page: "https://unsplash.com/photos/VoXqvbLAPjM" },
  "Petit Bateau Smocked Dress": { id: "1684244160171-97f5dac39204", page: "https://unsplash.com/photos/jH6nZse9o6E" },
  "Patagonia Kids Retro-X Fleece": { id: "1649937408746-4d2f603f91c8", page: "https://unsplash.com/photos/gJtwWqMiyUw" },
  "Melissa Mini Possession Sandals": { id: "1630407332126-70ebb700976b", page: "https://unsplash.com/photos/nTu4n0fpRho" },
};

export const unsplashUrl = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&h=800&q=75`;
