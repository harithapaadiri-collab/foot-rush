import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Link } from "@tanstack/react-router";
import { CheckCircle, ChevronLeft, CreditCard, Lock } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useCart } from "../contexts/CartContext";
import { formatINR } from "../utils/currency";

const FREE_SHIPPING_THRESHOLD = 8300;
const SHIPPING_COST = 829;

export function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "IN",
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
  });

  const shippingCost =
    totalPrice >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = totalPrice + shippingCost;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) {
      toast.error("Your cart is empty");
      return;
    }
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setIsLoading(false);
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <main
        className="max-w-lg mx-auto px-4 sm:px-6 py-20 text-center"
        data-ocid="checkout.success_state"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          <CheckCircle className="h-20 w-20 text-green-500 mx-auto mb-6" />
          <h1 className="font-extrabold text-3xl uppercase tracking-tight mb-3">
            Order Placed!
          </h1>
          <p className="text-muted-foreground mb-8">
            Thank you for shopping with Foot Rush. You'll receive a confirmation
            email shortly.
          </p>
          <Button
            size="lg"
            asChild
            className="uppercase font-bold tracking-wider"
            data-ocid="checkout.primary_button"
          >
            <Link to="/">Continue Shopping</Link>
          </Button>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Link
        to="/"
        className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors"
        data-ocid="checkout.link"
      >
        <ChevronLeft className="h-4 w-4" /> Back to Shopping
      </Link>

      <h1 className="font-extrabold text-4xl uppercase tracking-tight mb-10">
        Checkout
      </h1>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Form fields */}
          <div className="lg:col-span-2 space-y-10">
            {/* Contact */}
            <div>
              <h2 className="font-bold text-lg uppercase tracking-wider mb-6">
                Contact Information
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    data-ocid="checkout.input"
                    value={form.firstName}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, firstName: e.target.value }))
                    }
                    required
                    placeholder="Rahul"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    data-ocid="checkout.input"
                    value={form.lastName}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, lastName: e.target.value }))
                    }
                    required
                    placeholder="Sharma"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    data-ocid="checkout.input"
                    value={form.email}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, email: e.target.value }))
                    }
                    required
                    placeholder="rahul@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    type="tel"
                    data-ocid="checkout.input"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, phone: e.target.value }))
                    }
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>
            </div>

            {/* Shipping */}
            <div>
              <h2 className="font-bold text-lg uppercase tracking-wider mb-6">
                Shipping Address
              </h2>
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="address">Street Address</Label>
                  <Input
                    id="address"
                    data-ocid="checkout.input"
                    value={form.address}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, address: e.target.value }))
                    }
                    required
                    placeholder="123 MG Road"
                  />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2 col-span-2">
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      data-ocid="checkout.input"
                      value={form.city}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, city: e.target.value }))
                      }
                      required
                      placeholder="Mumbai"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="zip">PIN Code</Label>
                    <Input
                      id="zip"
                      data-ocid="checkout.input"
                      value={form.zip}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, zip: e.target.value }))
                      }
                      required
                      placeholder="400001"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Payment */}
            <div>
              <h2 className="font-bold text-lg uppercase tracking-wider mb-6 flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Payment
              </h2>
              <div className="bg-secondary/50 border border-border rounded-lg p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                  <Lock className="h-3 w-3" />
                  Secure 256-bit SSL encryption
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cardNumber">Card Number</Label>
                  <Input
                    id="cardNumber"
                    data-ocid="checkout.input"
                    value={form.cardNumber}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, cardNumber: e.target.value }))
                    }
                    required
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cardName">Cardholder Name</Label>
                  <Input
                    id="cardName"
                    data-ocid="checkout.input"
                    value={form.cardName}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, cardName: e.target.value }))
                    }
                    required
                    placeholder="RAHUL SHARMA"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="expiry">Expiry Date</Label>
                    <Input
                      id="expiry"
                      data-ocid="checkout.input"
                      value={form.expiry}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, expiry: e.target.value }))
                      }
                      required
                      placeholder="MM/YY"
                      maxLength={5}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cvv">CVV</Label>
                    <Input
                      id="cvv"
                      data-ocid="checkout.input"
                      value={form.cvv}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, cvv: e.target.value }))
                      }
                      required
                      placeholder="123"
                      maxLength={4}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-card border border-border rounded-xl p-6 sticky top-24">
              <h2 className="font-bold text-lg uppercase tracking-wider mb-6">
                Order Summary
              </h2>
              <div className="space-y-4 mb-6">
                {items.map((item, i) => (
                  <div
                    key={`${item.product.id}-${item.size}`}
                    className="flex gap-3"
                    data-ocid={`checkout.item.${i + 1}`}
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded-md bg-secondary"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">
                        {item.product.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Size {item.size} × {item.quantity}
                      </p>
                      <p className="font-semibold text-sm">
                        {formatINR(item.product.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <Separator className="mb-4" />
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>{formatINR(totalPrice)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>
                    {shippingCost === 0 ? "Free" : formatINR(shippingCost)}
                  </span>
                </div>
              </div>
              <Separator className="my-4" />
              <div className="flex justify-between font-bold text-lg mb-6">
                <span>Total</span>
                <span>{formatINR(total)}</span>
              </div>
              <Button
                type="submit"
                size="lg"
                className="w-full uppercase font-bold tracking-wider"
                disabled={isLoading || items.length === 0}
                data-ocid="checkout.submit_button"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 rounded-full border-2 border-primary-foreground border-t-transparent animate-spin" />
                    Processing...
                  </span>
                ) : (
                  "Place Order"
                )}
              </Button>
            </div>
          </div>
        </div>
      </form>
    </main>
  );
}
