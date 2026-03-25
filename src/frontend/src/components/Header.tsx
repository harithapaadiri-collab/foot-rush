import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Link, useNavigate } from "@tanstack/react-router";
import { Heart, Menu, Search, ShoppingBag, User } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useCart } from "../contexts/CartContext";
import { useWishlist } from "../contexts/WishlistContext";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const navLinks = [
  { label: "New Arrivals", category: "new" },
  { label: "Men", category: "men" },
  { label: "Women", category: "women" },
  { label: "Collections", category: "all" },
  { label: "Sale", category: "sale" },
];

interface HeaderProps {
  onAuthClick: () => void;
}

export function Header({ onAuthClick }: HeaderProps) {
  const { totalItems, setIsCartOpen } = useCart();
  const { wishlist } = useWishlist();
  const { identity, clear } = useInternetIdentity();
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate({
        to: "/products",
        search: { category: "all", q: searchQuery },
      });
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border shadow-xs">
      {/* Announcement bar */}
      <div className="bg-foreground text-primary-foreground text-center py-2 text-xs font-medium tracking-wide">
        Foot Rush — Modern footwear e-commerce brand. Free shipping on orders
        over $100.
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0" data-ocid="nav.link">
            <img
              src="/assets/uploads/whatsapp_image_2026-03-24_at_12.17.32_pm-019d233d-f8b5-75eb-9800-1cd2af7b1ef3-1.jpeg"
              alt="Foot Rush"
              className="h-12 w-auto object-contain"
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to="/products"
                search={{ category: link.category, q: "" }}
                data-ocid="nav.link"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/stories"
              data-ocid="nav.link"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Stories
            </Link>
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-1">
            <AnimatePresence>
              {searchOpen && (
                <motion.form
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 200, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  onSubmit={handleSearch}
                  className="overflow-hidden"
                >
                  <Input
                    data-ocid="search.input"
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search shoes..."
                    className="h-8 text-sm"
                  />
                </motion.form>
              )}
            </AnimatePresence>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSearchOpen((v) => !v)}
              className="h-9 w-9"
              data-ocid="search.button"
            >
              <Search className="h-4 w-4" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9"
              onClick={identity ? () => clear() : onAuthClick}
              data-ocid="nav.button"
            >
              <User className="h-4 w-4" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 relative"
              onClick={() => navigate({ to: "/wishlist" })}
              data-ocid="nav.button"
            >
              <Heart className="h-4 w-4" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-foreground text-primary-foreground text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold">
                  {wishlist.length}
                </span>
              )}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 relative"
              onClick={() => setIsCartOpen(true)}
              data-ocid="nav.button"
            >
              <ShoppingBag className="h-4 w-4" />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-foreground text-primary-foreground text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </Button>

            {/* Mobile menu */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9 md:hidden"
                  data-ocid="nav.button"
                >
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-72">
                <div className="flex flex-col gap-1 mt-8">
                  <img
                    src="/assets/uploads/whatsapp_image_2026-03-24_at_12.17.32_pm-019d233d-f8b5-75eb-9800-1cd2af7b1ef3-1.jpeg"
                    alt="Foot Rush"
                    className="h-10 w-auto object-contain mb-6"
                  />
                  {navLinks.map((link) => (
                    <Link
                      key={link.label}
                      to="/products"
                      search={{ category: link.category, q: "" }}
                      data-ocid="nav.link"
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-base font-medium py-3 border-b border-border hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                  <div className="mt-6">
                    {identity ? (
                      <Button
                        variant="outline"
                        className="w-full"
                        onClick={() => {
                          clear();
                          setMobileMenuOpen(false);
                        }}
                      >
                        Sign Out
                      </Button>
                    ) : (
                      <Button
                        className="w-full"
                        onClick={() => {
                          onAuthClick();
                          setMobileMenuOpen(false);
                        }}
                      >
                        Sign In
                      </Button>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
