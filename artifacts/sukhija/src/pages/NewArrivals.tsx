import { GoldDivider } from "@/components/GoldDivider";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/mockData";

const moreProducts = [
  {
    id: "13",
    name: "Kurta Palazzo Cotton",
    price: 1249,
    image: "https://images.unsplash.com/photo-1571203238827-4e3a00bdbad5?q=80&w=800&auto=format&fit=crop",
    category: "Cotton Suits",
  },
  {
    id: "14",
    name: "Cambric Printed Suit",
    price: 1099,
    image: "https://images.unsplash.com/photo-1583391733958-d62688f62337?q=80&w=800&auto=format&fit=crop",
    category: "Printed Suits",
  },
  {
    id: "15",
    name: "Party Wear Georgette",
    price: 2799,
    image: "https://images.unsplash.com/photo-1617019114583-affb34d1b3cd?q=80&w=800&auto=format&fit=crop",
    category: "Georgette Suits",
  },
  {
    id: "16",
    name: "Festival Embroidered Set",
    price: 3199,
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?q=80&w=800&auto=format&fit=crop",
    category: "Embroidered Suits",
  },
];

const allProducts = [...products, ...moreProducts];

export default function NewArrivals() {
  return (
    <div className="pt-16 md:pt-20 min-h-screen" style={{ background: "#faf7f2" }}>
      <div className="py-16 text-center" style={{ background: "#F5EFE0", borderBottom: "1px solid #e8d9c0" }}>
        <p className="text-xs uppercase tracking-[0.3em] mb-3" style={{ color: "#C49A3C", fontFamily: "'DM Sans', sans-serif" }}>Fresh In</p>
        <h1 className="text-4xl md:text-5xl mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#2C2C2C", fontWeight: 400 }}>
          New Arrivals
        </h1>
        <GoldDivider className="mt-4 max-w-xs mx-auto" />
        <p className="mt-4 text-sm" style={{ color: "#888", fontFamily: "'DM Sans', sans-serif" }}>
          {allProducts.length} pieces, just arrived
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {allProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
