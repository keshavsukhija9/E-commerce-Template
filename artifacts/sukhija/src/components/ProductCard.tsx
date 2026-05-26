import { Heart } from "lucide-react";
import { Link } from "wouter";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category?: string;
}

export function ProductCard({ product }: { product: Product }) {
  const { toggle, isWishlisted } = useWishlist();
  const { addToCart } = useCart();
  const wishlisted = isWishlisted(product.id);

  return (
    <div
      data-testid={`card-product-${product.id}`}
      className="group relative bg-white overflow-hidden transition-shadow duration-300 hover:shadow-xl"
      style={{ border: "1px solid #e8d9c0" }}
    >
      <div className="relative overflow-hidden aspect-[3/4]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-1583391733958-d62688f62337?q=80&w=600&auto=format&fit=crop`;
          }}
        />
        <button
          data-testid={`btn-wishlist-${product.id}`}
          onClick={() => toggle(product.id)}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center transition-all duration-200 hover:bg-white shadow-sm"
        >
          <Heart
            size={16}
            className={wishlisted ? "fill-current" : ""}
            style={{ color: wishlisted ? "#7B1C2E" : "#2C2C2C" }}
          />
        </button>
      </div>
      <div className="p-4">
        <p className="text-xs uppercase tracking-widest mb-1" style={{ color: "#C49A3C", fontFamily: "'DM Sans', sans-serif" }}>
          {product.category || "Ethnic Suit"}
        </p>
        <h3 className="text-sm font-medium mb-2 leading-snug" style={{ color: "#2C2C2C", fontFamily: "'Playfair Display', serif" }}>
          {product.name}
        </h3>
        <p className="text-base font-semibold mb-3" style={{ color: "#7B1C2E" }}>
          ₹{product.price.toLocaleString("en-IN")}
        </p>
        <div className="flex gap-2">
          <Link href={`/product/${product.id}`}>
            <button
              data-testid={`btn-view-${product.id}`}
              className="flex-1 py-2 text-xs uppercase tracking-wider border transition-all duration-200"
              style={{ borderColor: "#7B1C2E", color: "#7B1C2E", fontFamily: "'DM Sans', sans-serif" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "#7B1C2E";
                (e.currentTarget as HTMLButtonElement).style.color = "#F5EFE0";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                (e.currentTarget as HTMLButtonElement).style.color = "#7B1C2E";
              }}
            >
              View Details
            </button>
          </Link>
          <button
            data-testid={`btn-cart-${product.id}`}
            onClick={() => addToCart({ id: product.id, name: product.name, price: product.price, image: product.image })}
            className="w-9 h-9 flex items-center justify-center transition-all duration-200"
            style={{ background: "#7B1C2E", color: "#F5EFE0" }}
            title="Add to cart"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}
