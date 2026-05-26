import { useState } from "react";
import { GoldDivider } from "@/components/GoldDivider";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/mockData";

const categories = ["All", "Cotton Suits", "Georgette Suits", "Embroidered Suits", "Printed Suits"];

const extendedProducts = [
  ...products,
  {
    id: "9",
    name: "Anarkali Cotton Suit",
    price: 1799,
    image: "https://images.unsplash.com/photo-1621786030484-4c8ec6b515a8?q=80&w=800&auto=format&fit=crop",
    category: "Cotton Suits",
    description: "Elegant Anarkali style in breathable cotton.",
    fabric: "Cotton",
    workType: "Plain",
    occasion: "Casual Wear",
  },
  {
    id: "10",
    name: "Palazzo Georgette Set",
    price: 2299,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800&auto=format&fit=crop",
    category: "Georgette Suits",
    description: "Flowy palazzo set in soft georgette.",
    fabric: "Georgette",
    workType: "Embroidered",
    occasion: "Party Wear",
  },
  {
    id: "11",
    name: "Zari Border Suit",
    price: 1999,
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?q=80&w=800&auto=format&fit=crop",
    category: "Embroidered Suits",
    description: "Rich zari border detailing on a classic suit.",
    fabric: "Silk Blend",
    workType: "Zari Work",
    occasion: "Festive Wear",
  },
  {
    id: "12",
    name: "Ikat Print Suit",
    price: 1149,
    image: "https://images.unsplash.com/photo-1617019114583-affb34d1b3cd?q=80&w=800&auto=format&fit=crop",
    category: "Printed Suits",
    description: "Traditional Ikat print in vibrant colors.",
    fabric: "Cotton",
    workType: "Ikat Print",
    occasion: "Daily Wear",
  },
];

export default function Collections() {
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? extendedProducts : extendedProducts.filter((p) => p.category === active);

  return (
    <div className="pt-16 md:pt-20 min-h-screen" style={{ background: "#faf7f2" }}>
      {/* Header */}
      <div className="py-16 text-center" style={{ background: "#F5EFE0", borderBottom: "1px solid #e8d9c0" }}>
        <p className="text-xs uppercase tracking-[0.3em] mb-3" style={{ color: "#C49A3C", fontFamily: "'DM Sans', sans-serif" }}>Browse</p>
        <h1 className="text-4xl md:text-5xl mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#2C2C2C", fontWeight: 400 }}>
          Our Collections
        </h1>
        <GoldDivider className="mt-4 max-w-xs mx-auto" />
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-10 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              data-testid={`btn-filter-${cat.toLowerCase().replace(" ", "-")}`}
              onClick={() => setActive(cat)}
              className="px-5 py-2 text-xs uppercase tracking-wider transition-all duration-200"
              style={{
                background: active === cat ? "#7B1C2E" : "transparent",
                color: active === cat ? "#F5EFE0" : "#2C2C2C",
                border: active === cat ? "1px solid #7B1C2E" : "1px solid #c8b89a",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
