import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Link, useParams } from "@tanstack/react-router";
import {
  ChevronLeft,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  Shield,
  ShoppingBag,
  Star,
  Truck,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { ProductCard } from "../components/ProductCard";
import { useCart } from "../contexts/CartContext";
import { useWishlist } from "../contexts/WishlistContext";
import { getProductById, products } from "../data/products";
import { formatINR } from "../utils/currency";

export function ProductDetailPage() {
  const { productId } = useParams({ from: "/products/$productId" });
  const product = getProductById(productId);
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-20 text-center">
        <h1 className="text-2xl font-bold">Product not found</h1>
        <Button className="mt-6" asChild>
          <Link to="/products" search={{ category: "all", q: "" }}>
            Back to Shop
          </Link>
        </Button>
      </main>
    );
  }

  const wishlisted = isWishlisted(product.id);
  const related = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error("Please select a size");
      return;
    }
    addToCart(product, selectedSize, quantity);
    toast.success(`${product.name} added to cart!`);
  };

  const starRating = Math.floor(product.rating);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Breadcrumb */}
      <Link
        to="/products"
        search={{ category: "all", q: "" }}
        className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors"
        data-ocid="product.link"
      >
        <ChevronLeft className="h-4 w-4" /> Back to Shop
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="rounded-2xl overflow-hidden bg-secondary aspect-square"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Details */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div>
            {product.badge && (
              <Badge
                variant={product.badge === "Sale" ? "destructive" : "default"}
                className="mb-3"
              >
                {product.badge}
              </Badge>
            )}
            <h1 className="font-extrabold text-3xl uppercase tracking-tight">
              {product.name}
            </h1>
            <div className="flex items-center gap-1 mt-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-4 w-4 ${
                    star <= starRating ? "fill-star text-star" : "text-muted"
                  }`}
                />
              ))}
              <span className="text-sm font-medium ml-1">{product.rating}</span>
              <span className="text-sm text-muted-foreground">
                ({product.reviewCount} reviews)
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-extrabold text-3xl">
              {formatINR(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xl text-muted-foreground line-through">
                {formatINR(product.originalPrice)}
              </span>
            )}
          </div>

          <Separator />

          {/* Size selector */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <p className="font-semibold text-sm uppercase tracking-wider">
                Select Size
              </p>
              <button
                type="button"
                className="text-xs text-muted-foreground underline"
              >
                Size Guide
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`w-12 h-12 rounded-md border-2 text-sm font-medium transition-colors ${
                    selectedSize === size
                      ? "border-foreground bg-foreground text-primary-foreground"
                      : "border-border hover:border-foreground"
                  }`}
                  data-ocid="product.toggle"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div>
            <p className="font-semibold text-sm uppercase tracking-wider mb-3">
              Quantity
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
                data-ocid="product.toggle"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="font-bold text-lg w-8 text-center">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
                data-ocid="product.toggle"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              size="lg"
              className="flex-1 uppercase font-bold tracking-wider"
              onClick={handleAddToCart}
              data-ocid="product.primary_button"
            >
              <ShoppingBag className="mr-2 h-5 w-5" />
              Add to Cart
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => toggleWishlist(product.id)}
              data-ocid="product.toggle"
            >
              <Heart
                className={`h-5 w-5 ${
                  wishlisted ? "fill-red-500 text-red-500" : ""
                }`}
              />
            </Button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-4 pt-2">
            {[
              { Icon: Truck, text: "Free shipping over ₹8,300" },
              { Icon: RotateCcw, text: "30-day returns" },
              { Icon: Shield, text: "2-year warranty" },
            ].map(({ Icon, text }) => (
              <div key={text} className="text-center">
                <Icon className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
                <p className="text-xs text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>

          <Separator />

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-2">
              Description
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {product.description}
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-2">
              Colors
            </h3>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((color) => (
                <span
                  key={color}
                  className="text-xs border border-border rounded px-3 py-1"
                >
                  {color}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="font-bold text-2xl uppercase tracking-tight mb-8">
            You May Also Like
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
