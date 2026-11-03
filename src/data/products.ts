
export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  oldPrice: number;
  image: string;
  isDeal: boolean;
  isBestSeller: boolean;
  dealTag?: string;
  badge?: string;
  rating?: number;
  reviews?: number;
};

// Demo data only — not connected to the real database yet.
export const products: Product[] = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    category: "Audio & Gadgets",
    price: 2490,
    oldPrice: 2990,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85",
    isDeal: true,
    isBestSeller: false,
    dealTag: "BEST DEAL",
  },
  {
    id: 2,
    name: "Smart Watch Series",
    category: "Wearables",
    price: 3490,
    oldPrice: 4290,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85",
    isDeal: true,
    isBestSeller: false,
    dealTag: "POPULAR",
  },
  {
    id: 3,
    name: "Portable Bluetooth Speaker",
    category: "Audio & Gadgets",
    price: 1890,
    oldPrice: 2390,
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=85",
    isDeal: true,
    isBestSeller: false,
    dealTag: "HOT DEAL",
  },
  {
    id: 4,
    name: "Modern Wireless Earbuds",
    category: "Accessories",
    price: 1590,
    oldPrice: 1990,
    image:
      "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=700&q=85",
    isDeal: true,
    isBestSeller: false,
    dealTag: "SAVE MORE",
  },
  {
    id: 5,
    name: "Smartphone Pro Edition",
    category: "Smartphones",
    price: 18990,
    oldPrice: 21990,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85",
    isDeal: false,
    isBestSeller: true,
    badge: "BEST SELLER",
    rating: 4.9,
    reviews: 156,
  },
  {
    id: 6,
    name: "Ultra Slim Laptop",
    category: "Computing",
    price: 45990,
    oldPrice: 49990,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=85",
    isDeal: false,
    isBestSeller: true,
    badge: "TOP RATED",
    rating: 4.8,
    reviews: 92,
  },
  {
    id: 7,
    name: "Precision Wireless Mouse",
    category: "Accessories",
    price: 1290,
    oldPrice: 1590,
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=700&q=85",
    isDeal: false,
    isBestSeller: true,
    badge: "POPULAR",
    rating: 4.7,
    reviews: 84,
  },
  {
    id: 8,
    name: "Modern Lifestyle Camera",
    category: "Lifestyle",
    price: 12990,
    oldPrice: 14990,
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=85",
    isDeal: false,
    isBestSeller: true,
    badge: "TRENDING",
    rating: 4.8,
    reviews: 67,
  },

  // Lifestyle Collection
  {
    id: 201,
    name: "Portable Rechargeable Fan",
    category: "Lifestyle",
    price: 1490,
    oldPrice: 1890,
    image:
      "https://images.unsplash.com/photo-1618941716938-b165c2d3e7b1?auto=format&fit=crop&w=700&q=85",
    isDeal: false,
    isBestSeller: false,
    rating: 4.7,
    reviews: 35,
  },
  {
    id: 202,
    name: "Premium Wireless Headphones",
    category: "Lifestyle",
    price: 2490,
    oldPrice: 2990,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85",
    isDeal: false,
    isBestSeller: false,
    rating: 4.8,
    reviews: 48,
  },
  {
    id: 203,
    name: "Compact Digital Camera",
    category: "Lifestyle",
    price: 12990,
    oldPrice: 14990,
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=85",
    isDeal: false,
    isBestSeller: false,
    rating: 4.8,
    reviews: 67,
  },
  {
    id: 204,
    name: "Portable Mini Projector",
    category: "Lifestyle",
    price: 8990,
    oldPrice: 10990,
    image:
      "https://images.unsplash.com/photo-1535016120720-40c646be5580?auto=format&fit=crop&w=700&q=85",
    isDeal: false,
    isBestSeller: false,
    rating: 4.6,
    reviews: 29,
  },

  {
    id: 301,
    name: "Premium Wireless Headphones",
    category: "Audio & Gadgets",
    price: 2490,
    oldPrice: 2990,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85",
    isDeal: false,
    isBestSeller: false,
    badge: "TOP PICK",
    rating: 4.8,
    reviews: 128,
  },
  {
    id: 302,
    name: "Smart Watch Series",
    category: "Smart Wearables",
    price: 3490,
    oldPrice: 4290,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85",
    isDeal: false,
    isBestSeller: false,
    badge: "POPULAR",
    rating: 4.7,
    reviews: 96,
  },
  {
    id: 303,
    name: "Modern Wireless Earbuds",
    category: "Audio Accessories",
    price: 1590,
    oldPrice: 1990,
    image:
      "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=700&q=85",
    isDeal: false,
    isBestSeller: false,
    badge: "GREAT VALUE",
    rating: 4.6,
    reviews: 74,
  },
  {
    id: 304,
    name: "Precision Wireless Mouse",
    category: "Computer Accessories",
    price: 1290,
    oldPrice: 1590,
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=700&q=85",
    isDeal: false,
    isBestSeller: false,
    badge: "RECOMMENDED",
    rating: 4.7,
    reviews: 84,
  },
  
  {
    id: 101,
    name: "Smart Security Camera",
    category: "Home Security",
    price: 3490,
    oldPrice: 4290,
    image:
      "https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?auto=format&fit=crop&w=700&q=85",
    isDeal: false,
    isBestSeller: false,
    badge: "SMART HOME",
    rating: 4.8,
    reviews: 65,
  },
  {
    id: 102,
    name: "Smart LED Lighting",
    category: "Smart Lighting",
    price: 1290,
    oldPrice: 1590,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=85",
    isDeal: false,
    isBestSeller: false,
    badge: "SMART HOME",
    rating: 4.7,
    reviews: 42,
  },
  {
    id: 103,
    name: "Smart Home Speaker",
    category: "Smart Audio",
    price: 2990,
    oldPrice: 3590,
    image:
      "https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=700&q=85",
    isDeal: false,
    isBestSeller: false,
    badge: "SMART HOME",
    rating: 4.6,
    reviews: 38,
  },
  {
    id: 104,
    name: "Modern Smart Home Device",
    category: "Home Automation",
    price: 1890,
    oldPrice: 2390,
    image:
      "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=700&q=85",
    isDeal: false,
    isBestSeller: false,
    badge: "SMART HOME",
    rating: 4.7,
    reviews: 31,
  },
];

export const exclusiveDeals = products.filter(
  (product) => product.isDeal
);

export const bestSellers = products.filter(
  (product) => product.isBestSeller
);
