import { Button } from "@/components/ui/button";
import { useSearch } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { ProductCard } from "../components/ProductCard";
import { products } from "../data/products";

const categories = [
  { id: "all", label: "All" },
  { id: "new", label: "New Arrivals" },
  { id: "men", label: "Men" },
  { id: "women", label: "Women" },
  { id: "sale", label: "Sale" },
];

const sortOptions = [
  { id: "default", label: "Featured" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
  { id: "rating", label: "Top Rated" },
];

export function ProductsPage() {
  const search = useSearch({ from: "/products" });
  const [activeCategory, setActiveCategory] = useState(
    search.category || "all",
  );
  const [sortBy, setSortBy] = useState("default");

  const filtered = useMemo(() => {
    let result =
      activeCategory === "all"
        ? products
        : products.filter((p) => p.category === activeCategory);
    if (sortBy === "price-asc")
      result = [...result].sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc")
      result = [...result].sort((a, b) => b.price - a.price);
    else if (sortBy === "rating")
      result = [...result].sort((a, b) => b.rating - a.rating);
    return result;
  }, [activeCategory, sortBy]);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="font-extrabold uppercase text-4xl tracking-tight">
          Shop
        </h1>
        <p className="text-muted-foreground mt-1">{filtered.length} styles</p>
      </motion.div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div className="flex gap-2 flex-wrap">
          {categories.map((cat) => (
            <Button
              key={cat.id}
              variant={activeCategory === cat.id ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveCategory(cat.id)}
              className="uppercase text-xs font-bold tracking-wider"
              data-ocid="products.tab"
            >
              {cat.label}
            </Button>
          ))}
        </div>
        <div className="flex gap-2 flex-wrap">
          {sortOptions.map((opt) => (
            <Button
              key={opt.id}
              variant={sortBy === opt.id ? "default" : "ghost"}
              size="sm"
              onClick={() => setSortBy(opt.id)}
              className="text-xs"
              data-ocid="products.toggle"
            >
              {opt.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-24" data-ocid="products.empty_state">
          <p className="text-2xl font-bold">No products found</p>
          <p className="text-muted-foreground mt-2">Try a different category</p>
          <Button
            className="mt-6"
            onClick={() => setActiveCategory("all")}
            data-ocid="products.primary_button"
          >
            View All Products
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      )}
    </main>
  );
}
