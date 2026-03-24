import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Heart, Star } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { useCart } from "../contexts/CartContext";
import { useWishlist } from "../contexts/WishlistContext";
import type { Product } from "../data/products";
import { formatINR } from "../utils/currency";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    const defaultSize = product.sizes[Math.floor(product.sizes.length / 2)];
    addToCart(product, defaultSize);
    toast.success(`${product.name} added to cart!`);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleWishlist(product.id);
    toast.success(wishlisted ? "Removed from wishlist" : "Added to wishlist!");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      data-ocid={`products.item.${index + 1}`}
    >
      <Link
        to="/products/$productId"
        params={{ productId: product.id }}
        className="block group"
      >
        <div className="bg-card rounded-lg border border-border overflow-hidden shadow-card hover:shadow-md transition-shadow">
          {/* Image */}
          <div className="relative aspect-square bg-secondary overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            {product.badge && (
              <Badge
                className="absolute top-3 left-3 text-xs font-semibold uppercase"
                variant={product.badge === "Sale" ? "destructive" : "default"}
              >
                {product.badge}
              </Badge>
            )}
            <button
              type="button"
              onClick={handleWishlist}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center hover:bg-card transition-colors"
              data-ocid={`products.toggle.${index + 1}`}
            >
              <Heart
                className={`h-4 w-4 transition-colors ${
                  wishlisted
                    ? "fill-red-500 text-red-500"
                    : "text-muted-foreground"
                }`}
              />
            </button>
          </div>

          {/* Info */}
          <div className="p-4">
            <p className="font-semibold text-sm truncate">{product.name}</p>
            <div className="flex items-center gap-1 mt-1">
              <Star className="h-3 w-3 fill-star text-star" />
              <span className="text-xs font-medium">{product.rating}</span>
              <span className="text-xs text-muted-foreground">
                ({product.reviewCount})
              </span>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <span className="font-bold">{formatINR(product.price)}</span>
              {product.originalPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  {formatINR(product.originalPrice)}
                </span>
              )}
            </div>
            <Button
              className="w-full mt-3 uppercase text-xs font-bold tracking-wider"
              size="sm"
              onClick={handleAddToCart}
              data-ocid={`products.primary_button.${index + 1}`}
            >
              Add to Cart
            </Button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
