export const categories = [
  {
    id: 'furniture',
    name: 'Furniture',
    image: '/assets/category-furniture.jpg',
    alt: 'Minimalist wooden furniture collection',
  },
  {
    id: 'lighting',
    name: 'Lighting',
    image: '/assets/category-lighting.jpg',
    alt: 'Warm sculptural lighting fixtures',
  },
  {
    id: 'decor',
    name: 'Decor',
    image: '/assets/category-decor.jpg',
    alt: 'Ceramic and natural home decor objects',
  },
  {
    id: 'textile',
    name: 'Textile',
    image: '/assets/category-textile.jpg',
    alt: 'Soft linen and woven home textiles',
  },
  {
    id: 'storage',
    name: 'Storage',
    image: '/assets/category-storage.jpg',
    alt: 'Woven baskets and wooden shelving storage',
  },
  {
    id: 'plants',
    name: 'Plants',
    image: '/assets/category-plants.jpg',
    alt: 'Indoor botanicals and ceramic planters',
  },
]

export const featuredProducts = [
  {
    id: 'lacey-lounge-chair',
    name: 'Lacey Lounge Chair',
    category: 'Furniture',
    price: 2499000,
    rating: 4.8,
    image: '/assets/featured-lacey-lounge-chair.jpg',
    alt: 'Lacey Lounge Chair in warm oak and cream upholstery',
  },
  {
    id: 'aura-table-lamp',
    name: 'Aura Table Lamp',
    category: 'Lighting',
    price: 799000,
    rating: 4.9,
    image: '/assets/featured-aura-table-lamp.jpg',
    alt: 'Aura Table Lamp with ceramic base and linen shade',
  },
  {
    id: 'olive-tree-pot',
    name: 'Olive Tree Pot',
    category: 'Plants',
    price: 549000,
    rating: 4.7,
    image: '/assets/featured-olive-tree-pot.jpg',
    alt: 'Olive tree in a textured stoneware planter',
  },
  {
    id: 'nordic-shelf',
    name: 'Nordic Shelf',
    category: 'Storage',
    price: 1899000,
    rating: 4.8,
    image: '/assets/featured-nordic-shelf.jpg',
    alt: 'Nordic wooden wall shelf',
  },
]

export const bestSellingProducts = [
  {
    id: 'madera-dining-table',
    name: 'Madera Dining Table',
    category: 'Furniture',
    price: 3499000,
    rating: 4.8,
    image: '/assets/bestseller-madera-dining-table.jpg',
    alt: 'Madera solid wood dining table',
  },
  {
    id: 'virela-armchair',
    name: 'Virela Armchair',
    category: 'Furniture',
    price: 2299000,
    rating: 4.8,
    image: '/assets/bestseller-virela-armchair.jpg',
    alt: 'Virela Armchair in neutral bouclé fabric',
  },
  {
    id: 'lume-pendant-lamp',
    name: 'Lume Pendant Lamp',
    category: 'Lighting',
    price: 1299000,
    rating: 4.7,
    image: '/assets/bestseller-lume-pendant-lamp.jpg',
    alt: 'Lume Pendant Lamp suspended over dining space',
  },
  {
    id: 'rattan-basket',
    name: 'Rattan Basket',
    category: 'Storage',
    price: 299000,
    rating: 4.9,
    image: '/assets/bestseller-rattan-basket.jpg',
    alt: 'Handwoven natural rattan storage basket',
  },
]

export const footerData = {
  brand: {
    name: 'NOMA Studio',
    logo: '/assets/logo-noma-studio.png',
    description:
      'Timeless furniture, lighting, and natural objects crafted for calm, tactile living spaces.',
  },
  columns: [
    {
      title: 'Shop',
      links: [
        { label: 'Categories', href: '#categories' },
        { label: 'Featured Products', href: '#shop' },
        { label: 'Special Offer', href: '#promo' },
        { label: 'Best Sellers', href: '#bestsellers' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'Home', href: '#home' },
        { label: 'Our Story', href: '#about' },
        { label: 'Newsletter', href: '#newsletter' },
        { label: 'Contact', href: '#contact' },
      ],
    },
  ],
  copyright: '© 2026 NOMA Studio. All rights reserved.',
}
