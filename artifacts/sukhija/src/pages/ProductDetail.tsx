import { useState } from "react";
import { useRoute, Link } from "wouter";
import { Heart, ChevronLeft, Star, Truck, RefreshCw, Shield } from "lucide-react";
import { products } from "@/data/mockData";
import { ProductCard } from "@/components/ProductCard";
import { GoldDivider } from "@/components/GoldDivider";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

const sizeGuide = [
  { size: "XS", top: "36\"", bottom: "34\"", dupatta: "2.25m" },
  { size: "S", top: "38\"", bottom: "36\"", dupatta: "2.25m" },
  { size: "M", top: "40\"", bottom: "38\"", dupatta: "2.25m" },
  { size: "L", top: "42\"", bottom: "40\"", dupatta: "2.25m" },
  { size: "XL", top: "44\"", bottom: "42\"", dupatta: "2.25m" },
  { size: "XXL", top: "46\"", bottom: "44\"", dupatta: "2.25m" },
];

export default function ProductDetail() {
  const [, params] = useRoute("/product/:id");
  const id = params?.id;
  const product = products.find((p) => p.id === id) || products[0];
  const related = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4);
  const fallbackRelated = products.filter((p) => p.id !== product.id).slice(0, 4);

  const { addToCart } = useCart();
  const { toggle, isWishlisted } = useWishlist();
  const wishlisted = isWishlisted(product.id);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [added, setAdded] = useState(false);

  const images = [product.image, ...products.filter((p) => p.id !== product.id).slice(0, 3).map((p) => p.image)];

  function handleAddToCart() {
    addToCart({ id: product.id, name: product.name, price: product.price, image: product.image });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="pt-16 md:pt-20 min-h-screen" style={{ background: "#faf7f2" }}>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-8">
          <Link href="/">
            <span className="text-xs cursor-pointer hover:underline" style={{ color: "#999", fontFamily: "'DM Sans', sans-serif" }}>Home</span>
          </Link>
          <span style={{ color: "#ccc" }}>/</span>
          <Link href="/collections">
            <span className="text-xs cursor-pointer hover:underline" style={{ color: "#999", fontFamily: "'DM Sans', sans-serif" }}>Collections</span>
          </Link>
          <span style={{ color: "#ccc" }}>/</span>
          <span className="text-xs" style={{ color: "#2C2C2C", fontFamily: "'DM Sans', sans-serif" }}>{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Images */}
          <div className="flex gap-4">
            {/* Thumbnails */}
            <div className="flex flex-col gap-3 w-16 flex-shrink-0">
              {images.slice(0, 4).map((img, i) => (
                <button
                  key={i}
                  data-testid={`btn-thumb-${i}`}
                  onClick={() => setSelectedImage(i)}
                  className="w-16 h-16 overflow-hidden transition-all duration-200"
                  style={{
                    border: selectedImage === i ? "2px solid #C49A3C" : "1px solid #e8d9c0",
                    opacity: selectedImage === i ? 1 : 0.7,
                  }}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            {/* Main Image */}
            <div className="flex-1 aspect-[4/5] overflow-hidden" style={{ border: "1px solid #e8d9c0" }}>
              <img
                data-testid="img-product-main"
                src={images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover transition-all duration-500"
              />
            </div>
          </div>

          {/* Product Info */}
          <div>
            <p className="text-xs uppercase tracking-widest mb-2" style={{ color: "#C49A3C", fontFamily: "'DM Sans', sans-serif" }}>
              {product.category}
            </p>
            <h1 className="text-3xl md:text-4xl mb-3" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#2C2C2C", fontWeight: 500 }}>
              {product.name}
            </h1>
            <div className="flex items-center gap-2 mb-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} style={{ color: "#C49A3C", fill: "#C49A3C" }} />
              ))}
              <span className="text-xs ml-1" style={{ color: "#999" }}>(24 reviews)</span>
            </div>
            <p className="text-3xl font-semibold mb-2" style={{ color: "#7B1C2E", fontFamily: "'Cormorant Garamond', serif" }}>
              ₹{product.price.toLocaleString("en-IN")}
            </p>
            <p className="text-xs mb-6" style={{ color: "#999" }}>Inclusive of all taxes</p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {[product.fabric, product.workType, product.occasion].filter(Boolean).map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs uppercase tracking-wider"
                  style={{ background: "#F5EFE0", border: "1px solid #e8d9c0", color: "#666", fontFamily: "'DM Sans', sans-serif" }}
                >
                  {tag}
                </span>
              ))}
            </div>

            <GoldDivider className="mb-6" />

            {/* Description */}
            <p className="text-sm leading-relaxed mb-6" style={{ color: "#555", fontFamily: "'DM Sans', sans-serif" }}>
              {product.description}
            </p>

            {/* Size Guide */}
            <div className="mb-6">
              <p className="text-xs uppercase tracking-widest mb-3" style={{ color: "#2C2C2C", fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>
                Size Guide (Semi-Stitched)
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-xs" style={{ borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ background: "#F5EFE0" }}>
                      {["Size", "Top", "Bottom", "Dupatta"].map((h) => (
                        <th key={h} className="px-3 py-2 text-left" style={{ border: "1px solid #e8d9c0", color: "#666", fontFamily: "'DM Sans', sans-serif" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sizeGuide.map((row) => (
                      <tr
                        key={row.size}
                        data-testid={`row-size-${row.size}`}
                        onClick={() => setSelectedSize(row.size)}
                        className="cursor-pointer transition-colors duration-150"
                        style={{ background: selectedSize === row.size ? "#F5EFE0" : "#fff", border: selectedSize === row.size ? "1px solid #C49A3C" : "none" }}
                      >
                        <td className="px-3 py-2 font-semibold" style={{ border: "1px solid #e8d9c0", color: "#7B1C2E" }}>{row.size}</td>
                        <td className="px-3 py-2" style={{ border: "1px solid #e8d9c0", color: "#555" }}>{row.top}</td>
                        <td className="px-3 py-2" style={{ border: "1px solid #e8d9c0", color: "#555" }}>{row.bottom}</td>
                        <td className="px-3 py-2" style={{ border: "1px solid #e8d9c0", color: "#555" }}>{row.dupatta}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {selectedSize && (
                <p className="text-xs mt-2" style={{ color: "#C49A3C" }}>Selected: {selectedSize}</p>
              )}
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-3 mb-6">
              <button
                data-testid="btn-add-to-cart"
                onClick={handleAddToCart}
                className="flex-1 py-3 text-sm uppercase tracking-wider font-medium transition-all duration-200 hover:opacity-90"
                style={{ background: "#7B1C2E", color: "#F5EFE0", fontFamily: "'DM Sans', sans-serif" }}
              >
                {added ? "Added to Cart!" : "Add to Cart"}
              </button>
              <button
                data-testid="btn-add-to-wishlist"
                onClick={() => toggle(product.id)}
                className="flex items-center gap-2 px-5 py-3 text-sm uppercase tracking-wider transition-all duration-200"
                style={{
                  border: "1px solid #C49A3C",
                  color: wishlisted ? "#7B1C2E" : "#2C2C2C",
                  background: wishlisted ? "#F5EFE0" : "transparent",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                <Heart size={16} style={{ fill: wishlisted ? "#7B1C2E" : "none", color: wishlisted ? "#7B1C2E" : "#C49A3C" }} />
                Wishlist
              </button>
            </div>

            {/* Shipping Info */}
            <div className="p-4 space-y-3" style={{ background: "#F5EFE0", border: "1px solid #e8d9c0" }}>
              <div className="flex items-center gap-3">
                <Truck size={16} style={{ color: "#C49A3C" }} />
                <span className="text-xs" style={{ color: "#555", fontFamily: "'DM Sans', sans-serif" }}>
                  Free shipping above ₹999 | Delivered in 5–7 days
                </span>
              </div>
              <div className="flex items-center gap-3">
                <RefreshCw size={16} style={{ color: "#C49A3C" }} />
                <span className="text-xs" style={{ color: "#555", fontFamily: "'DM Sans', sans-serif" }}>
                  Easy 7-day returns on unworn items
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Shield size={16} style={{ color: "#C49A3C" }} />
                <span className="text-xs" style={{ color: "#555", fontFamily: "'DM Sans', sans-serif" }}>
                  100% authentic fabric, quality checked before dispatch
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#2C2C2C", fontWeight: 400 }}>
              You May Also Like
            </h2>
            <GoldDivider className="max-w-xs mx-auto" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {(related.length > 0 ? related : fallbackRelated).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
