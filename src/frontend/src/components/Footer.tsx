import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiFacebook, SiInstagram, SiTiktok, SiX } from "react-icons/si";
import { toast } from "sonner";

export function Footer() {
  const [email, setEmail] = useState("");

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success("You're subscribed! Welcome to the Foot Rush family.");
      setEmail("");
    }
  };

  return (
    <footer className="bg-foreground text-primary-foreground mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Links */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-widest mb-6 opacity-60">
              Links
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/products"
                  search={{ category: "new", q: "" }}
                  data-ocid="nav.link"
                  className="text-sm opacity-70 hover:opacity-100 transition-opacity"
                >
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  search={{ category: "men", q: "" }}
                  data-ocid="nav.link"
                  className="text-sm opacity-70 hover:opacity-100 transition-opacity"
                >
                  Men's Collection
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  search={{ category: "women", q: "" }}
                  data-ocid="nav.link"
                  className="text-sm opacity-70 hover:opacity-100 transition-opacity"
                >
                  Women's Collection
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  search={{ category: "sale", q: "" }}
                  data-ocid="nav.link"
                  className="text-sm opacity-70 hover:opacity-100 transition-opacity"
                >
                  Sale
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-widest mb-6 opacity-60">
              Follow Us
            </h3>
            <div className="flex gap-4 mb-6">
              {[
                {
                  Icon: SiInstagram,
                  label: "Instagram",
                  href: "https://instagram.com",
                },
                { Icon: SiX, label: "X", href: "https://x.com" },
                {
                  Icon: SiFacebook,
                  label: "Facebook",
                  href: "https://facebook.com",
                },
                { Icon: SiTiktok, label: "TikTok", href: "https://tiktok.com" },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full border border-primary-foreground/30 flex items-center justify-center opacity-70 hover:opacity-100 transition-opacity"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
            <p className="text-sm opacity-60 leading-relaxed">
              Join over 50,000 sneaker enthusiasts following our journey. Get
              first access to drops, style guides, and exclusive content.
            </p>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-widest mb-6 opacity-60">
              Newsletter
            </h3>
            <p className="text-sm opacity-70 mb-4">
              Be the first to know about new releases, exclusive deals, and the
              latest sneaker news.
            </p>
            <form onSubmit={handleNewsletter} className="flex flex-col gap-3">
              <Input
                data-ocid="newsletter.input"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40"
              />
              <Button
                type="submit"
                data-ocid="newsletter.submit_button"
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-foreground"
              >
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs opacity-50">
          <p>© {new Date().getFullYear()} Foot Rush. All rights reserved.</p>
          <p>
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              className="underline hover:opacity-100 transition-opacity"
              target="_blank"
              rel="noreferrer"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
