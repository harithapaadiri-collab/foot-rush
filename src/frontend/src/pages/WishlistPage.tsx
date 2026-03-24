import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { motion } from "motion/react";
import { ProductCard } from "../components/ProductCard";
import { useWishlist } from "../contexts/WishlistContext";
import { products } from "../data/products";

export function WishlistPage() {
  const { wishlist } = useWishlist();
  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="font-extrabold uppercase text-4xl tracking-tight">
          Wishlist
        </h1>
        <p className="text-muted-foreground mt-1">
          {wishlistedProducts.length} items saved
        </p>
      </motion.div>

      {wishlistedProducts.length === 0 ? (
        <div className="text-center py-24" data-ocid="wishlist.empty_state">
          <Heart className="h-20 w-20 text-muted-foreground mx-auto mb-6" />
          <h2 className="text-2xl font-bold">Your wishlist is empty</h2>
          <p className="text-muted-foreground mt-2">
            Save items you love by clicking the heart icon
          </p>
          <Button
            className="mt-6 uppercase font-bold tracking-wider"
            asChild
            data-ocid="wishlist.primary_button"
          >
            <Link to="/products" search={{ category: "all", q: "" }}>
              Start Shopping
            </Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {wishlistedProducts.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      )}
    </main>
  );
}
