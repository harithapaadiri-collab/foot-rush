export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: "men" | "women" | "new" | "sale";
  image: string;
  rating: number;
  reviewCount: number;
  description: string;
  sizes: number[];
  colors: string[];
  badge?: string;
}

export const products: Product[] = [
  {
    id: "air-rush-pro",
    name: "Air Rush Pro",
    price: 10799,
    category: "men",
    image: "/assets/generated/product-air-rush-pro.dim_400x400.jpg",
    rating: 4.8,
    reviewCount: 312,
    description:
      "Engineered for peak performance, the Air Rush Pro combines responsive cushioning with a breathable upper for all-day comfort. Perfect for runners who demand the best.",
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    colors: ["White/Black", "Black/Red", "Navy/White"],
    badge: "Best Seller",
  },
  {
    id: "velvet-stride",
    name: "Velvet Stride",
    price: 9129,
    category: "women",
    image: "/assets/generated/product-velvet-stride.dim_400x400.jpg",
    rating: 4.9,
    reviewCount: 245,
    description:
      "The Velvet Stride blends luxury with comfort in a sleek silhouette. Rose gold accents and premium leather make this the perfect everyday sneaker for the modern woman.",
    sizes: [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 10],
    colors: ["White/Rose Gold", "Black/Silver", "Blush Pink"],
    badge: "New",
  },
  {
    id: "urban-court",
    name: "Urban Court Classic",
    price: 12449,
    category: "new",
    image: "/assets/generated/product-urban-court.dim_400x400.jpg",
    rating: 4.7,
    reviewCount: 189,
    description:
      "A timeless basketball silhouette reimagined for the streets. The Urban Court Classic channels retro energy with premium black and gold materials.",
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12, 13],
    colors: ["Black/Gold", "White/Gold", "All Black"],
    badge: "New Arrival",
  },
  {
    id: "clean-slate",
    name: "Clean Slate",
    price: 7469,
    category: "men",
    image: "/assets/generated/product-clean-slate.dim_400x400.jpg",
    rating: 4.6,
    reviewCount: 427,
    description:
      "Sometimes less is more. The Clean Slate is a masterclass in minimalist design — premium leather, clean lines, and no-fuss styling that pairs with everything.",
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    colors: ["Triple White", "Off White", "Cream"],
  },
  {
    id: "trail-blazer",
    name: "Trail Blazer X",
    price: 11619,
    category: "men",
    image: "/assets/generated/product-trail-blazer.dim_400x400.jpg",
    rating: 4.7,
    reviewCount: 156,
    description:
      "Built for adventure, designed for the street. The Trail Blazer X features aggressive grip outsoles and water-resistant materials for wherever the journey takes you.",
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12, 13],
    colors: ["Olive/Orange", "Black/Red", "Gray/Blue"],
  },
  {
    id: "cloud-platform",
    name: "Cloud Platform",
    price: 9959,
    category: "women",
    image: "/assets/generated/product-cloud-platform.dim_400x400.jpg",
    rating: 4.8,
    reviewCount: 298,
    description:
      "Walk on clouds with the Platform's ultra-thick sole and memory foam insole. A bold fashion statement that doesn't compromise on comfort.",
    sizes: [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 10],
    colors: ["Lavender/White", "Black/White", "Powder Blue"],
    badge: "Trending",
  },
  {
    id: "apex-high",
    name: "Apex High Top",
    price: 13279,
    originalPrice: 16599,
    category: "sale",
    image: "/assets/generated/product-apex-high.dim_400x400.jpg",
    rating: 4.5,
    reviewCount: 203,
    description:
      "Make a statement with the Apex High Top. Sleek silver detailing and premium materials elevate this classic silhouette into something truly special.",
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    colors: ["Black/Silver", "White/Silver", "All Black"],
    badge: "Sale",
  },
  {
    id: "swift-slip",
    name: "Swift Slip-On",
    price: 6639,
    originalPrice: 8299,
    category: "sale",
    image: "/assets/generated/product-swift-slip.dim_400x400.jpg",
    rating: 4.4,
    reviewCount: 381,
    description:
      "Effortless style meets effortless wear. The Swift Slip-On's elastic construction means no lacing required — just slide in and go.",
    sizes: [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 10],
    colors: ["Navy/White", "Black/White", "Gray/White"],
    badge: "Sale",
  },
];

export const getProductsByCategory = (category: string) => {
  if (category === "all") return products;
  return products.filter((p) => p.category === category);
};

export const getProductById = (id: string) => {
  return products.find((p) => p.id === id);
};
