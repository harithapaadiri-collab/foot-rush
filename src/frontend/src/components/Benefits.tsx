import { Headphones, RefreshCw, Truck } from "lucide-react";

const benefits = [
  { icon: Truck, title: "Free Shipping", desc: "On all orders over ₹5,000" },
  { icon: RefreshCw, title: "30-Day Returns", desc: "No questions asked" },
  { icon: Headphones, title: "24/7 Support", desc: "Always here to help" },
];

export function Benefits() {
  return (
    <section
      style={{
        background:
          "linear-gradient(90deg, #F05A28 0%, #e91e8c 50%, #8b5cf6 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="flex items-center gap-4 justify-center md:justify-start"
            >
              <div className="bg-white/20 rounded-full p-3">
                <b.icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-body font-700 text-sm uppercase tracking-wide text-white">
                  {b.title}
                </p>
                <p className="font-body text-sm text-white/80">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
