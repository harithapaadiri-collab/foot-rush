import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { ProductCard } from "../components/ProductCard";
import { products } from "../data/products";

const featuredCollections = [
  {
    id: "men",
    title: "Men's Collection",
    subtitle: "Bold. Performance. Style.",
    image: "/assets/generated/collection-men.dim_600x400.jpg",
    category: "men",
  },
  {
    id: "women",
    title: "Women's Collection",
    subtitle: "Elegance meets comfort.",
    image: "/assets/generated/collection-women.dim_600x400.jpg",
    category: "women",
  },
  {
    id: "new",
    title: "New Arrivals",
    subtitle: "Fresh drops every week.",
    image: "/assets/generated/collection-new-arrivals.dim_600x400.jpg",
    category: "new",
  },
];

const trendingProducts = products.slice(0, 4);

export function HomePage() {
  const navigate = useNavigate();

  return (
    <main>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div
            className="relative rounded-2xl overflow-hidden bg-foreground"
            style={{ minHeight: 480 }}
          >
            <img
              src="/assets/generated/hero-banner.dim_1400x600.jpg"
              alt="Foot Rush Hero"
              className="w-full h-full object-cover absolute inset-0 opacity-70"
            />
            <div
              className="relative z-10 flex flex-col justify-center h-full p-10 sm:p-16"
              style={{ minHeight: 480 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
              >
                <p className="text-white/60 text-sm font-semibold uppercase tracking-widest mb-4">
                  New Season 2026
                </p>
                <h1 className="text-white font-extrabold uppercase leading-none text-5xl sm:text-7xl mb-6">
                  URBAN
                  <br />
                  PACE.
                  <br />
                  <span className="italic">SNEAKER</span>
                  <br />
                  SOUL.
                </h1>
                <Button
                  size="lg"
                  className="bg-white text-black hover:bg-white/90 uppercase font-bold tracking-widest text-sm"
                  onClick={() =>
                    navigate({
                      to: "/products",
                      search: { category: "new", q: "" },
                    })
                  }
                  data-ocid="hero.primary_button"
                >
                  Shop New Arrivals
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-bold text-2xl uppercase tracking-tight">
            Featured Collections
          </h2>
          <Link
            to="/products"
            search={{ category: "all", q: "" }}
            data-ocid="collections.link"
            className="text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all"
          >
            View All <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {featuredCollections.map((col, i) => (
            <motion.div
              key={col.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              data-ocid={`collections.item.${i + 1}`}
            >
              <Link
                to="/products"
                search={{ category: col.category, q: "" }}
                className="block relative rounded-xl overflow-hidden group aspect-[3/2]"
              >
                <img
                  src={col.image}
                  alt={col.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <p className="text-white/70 text-xs font-medium uppercase tracking-wider">
                    {col.subtitle}
                  </p>
                  <h3 className="text-white font-bold text-xl mt-1">
                    {col.title}
                  </h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trending Now */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-bold text-2xl uppercase tracking-tight">
            Trending Now
          </h2>
          <Link
            to="/products"
            search={{ category: "all", q: "" }}
            data-ocid="trending.link"
            className="text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all"
          >
            View All <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {trendingProducts.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>

      {/* Promo Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl bg-foreground text-primary-foreground p-10 sm:p-16 text-center"
        >
          <p className="text-primary-foreground/60 text-sm uppercase tracking-widest font-medium mb-4">
            Limited Time
          </p>
          <h2 className="font-extrabold uppercase text-4xl sm:text-5xl mb-6">
            UP TO 40% OFF
          </h2>
          <p className="text-primary-foreground/70 mb-8 max-w-md mx-auto">
            Don't miss our biggest sale of the season. Shop hundreds of styles
            at incredible prices.
          </p>
          <Button
            size="lg"
            variant="outline"
            className="border-white text-white hover:bg-white hover:text-black uppercase font-bold tracking-widest text-sm"
            asChild
            data-ocid="promo.primary_button"
          >
            <Link to="/products" search={{ category: "sale", q: "" }}>
              Shop the Sale
            </Link>
          </Button>
        </motion.div>
      </section>
    </main>
  );
}
