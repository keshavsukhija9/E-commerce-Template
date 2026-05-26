import { useState, useEffect, useCallback } from "react";
import { Link } from "wouter";
import { ChevronLeft, ChevronRight, Package, Truck, RefreshCw, Users, Scissors, Shield, MessageSquare, Star } from "lucide-react";
import { GoldDivider } from "@/components/GoldDivider";
import { ProductCard } from "@/components/ProductCard";
import { products, collections } from "@/data/mockData";

const heroSlides = [
  {
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?q=80&w=1920&auto=format&fit=crop",
    heading: "Elegance in Every Thread",
    cta: "Explore Collection",
    href: "/collections",
  },
  {
    image: "https://images.unsplash.com/photo-1571203238827-4e3a00bdbad5?q=80&w=1920&auto=format&fit=crop",
    heading: "Semi-Stitched Suits for Every Occasion",
    cta: "Shop Now",
    href: "/new-arrivals",
  },
  {
    image: "https://images.unsplash.com/photo-1617019114583-affb34d1b3cd?q=80&w=1920&auto=format&fit=crop",
    heading: "Crafted for the Modern Indian Woman",
    cta: "View New Arrivals",
    href: "/new-arrivals",
  },
];

const trustItems = [
  { icon: <Package size={18} />, text: "Premium Fabric Quality" },
  { icon: <Truck size={18} />, text: "Pan India Delivery" },
  { icon: <RefreshCw size={18} />, text: "Easy Returns" },
  { icon: <Users size={18} />, text: "10,000+ Happy Customers" },
];

const whyItems = [
  { icon: <Star size={28} />, title: "Handpicked Designs", desc: "Curated ethnic prints and embroideries, selected for beauty and quality." },
  { icon: <Scissors size={28} />, title: "Semi-Stitched Freedom", desc: "Tailored to your exact fit — stitch it your way, your size." },
  { icon: <Shield size={28} />, title: "Quality Assured", desc: "Every fabric is checked and verified before dispatch." },
  { icon: <MessageSquare size={28} />, title: "Dedicated Support", desc: "Real humans, real help — we're here whenever you need us." },
];

const testimonials = [
  { name: "Priya S.", city: "Jaipur", rating: 5, text: "Absolutely love the fabric quality! The cotton suit is so light and comfortable. I've been wearing it all summer and it still looks as good as day one." },
  { name: "Meena K.", city: "Pune", rating: 5, text: "The semi-stitched option is a blessing. Got it stitched by my local tailor and the fit is absolutely perfect. Will definitely order more." },
  { name: "Ritika M.", city: "Chandigarh", rating: 5, text: "Beautifully packed and delivered in just 5 days. The georgette suit is even more gorgeous in person. Highly recommend Sukhija's!" },
];

const lookbookImages = [
  "https://images.unsplash.com/photo-1583391733958-d62688f62337?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1617019114583-affb34d1b3cd?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1571203238827-4e3a00bdbad5?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1589465885857-44edb59bbff2?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1603487508849-db3cb2d75f28?q=80&w=600&auto=format&fit=crop",
];

const collectionImages = [
  "https://images.unsplash.com/photo-1583391733956-6c78276477e2?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1617019114583-affb34d1b3cd?q=80&w=800&auto=format&fit=crop",
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((s) => (s + 1) % heroSlides.length);
  }, []);

  const prevSlide = () => setCurrentSlide((s) => (s - 1 + heroSlides.length) % heroSlides.length);

  useEffect(() => {
    const timer = setInterval(nextSlide, 4500);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <div className="pt-16 md:pt-20">
      {/* HERO */}
      <section className="relative h-[70vh] md:h-screen overflow-hidden" data-testid="section-hero">
        {heroSlides.map((slide, i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-1000"
            style={{ opacity: i === currentSlide ? 1 : 0 }}
          >
            <img src={slide.image} alt={slide.heading} className="w-full h-full object-cover" />
            <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.6) 100%)" }} />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center px-4" style={{ opacity: i === currentSlide ? 1 : 0, transition: "opacity 1.2s ease" }}>
                <p className="text-xs uppercase tracking-[0.3em] mb-4" style={{ color: "#C49A3C" }}>Sukhija's Ethnic Collection</p>
                <h1 className="text-4xl md:text-6xl lg:text-7xl mb-6 leading-tight" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F5EFE0", fontWeight: 300 }}>
                  {slide.heading}
                </h1>
                <Link href={slide.href}>
                  <button
                    data-testid={`btn-hero-cta-${i}`}
                    className="px-8 py-3 text-xs uppercase tracking-widest transition-all duration-300 hover:bg-opacity-90"
                    style={{ background: "#7B1C2E", color: "#F5EFE0", border: "1px solid #C49A3C", fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {slide.cta}
                  </button>
                </Link>
              </div>
            </div>
          </div>
        ))}
        {/* Controls */}
        <button onClick={prevSlide} data-testid="btn-hero-prev" className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-black/30 hover:bg-black/50 transition-colors" style={{ color: "#F5EFE0" }}>
          <ChevronLeft size={20} />
        </button>
        <button onClick={nextSlide} data-testid="btn-hero-next" className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-black/30 hover:bg-black/50 transition-colors" style={{ color: "#F5EFE0" }}>
          <ChevronRight size={20} />
        </button>
        {/* Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className="h-0.5 transition-all duration-300"
              style={{ background: i === currentSlide ? "#C49A3C" : "rgba(255,255,255,0.5)", width: i === currentSlide ? "32px" : "16px" }}
            />
          ))}
        </div>
      </section>

      {/* TRUST BANNER */}
      <section data-testid="section-trust" style={{ background: "#7B1C2E" }}>
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-0 md:divide-x divide-white/20">
            {trustItems.map((item, i) => (
              <div key={i} className="flex items-center justify-center gap-2 py-2 md:py-3 px-4">
                <span style={{ color: "#C49A3C" }}>{item.icon}</span>
                <span className="text-xs uppercase tracking-wider" style={{ color: "#F5EFE0", fontFamily: "'DM Sans', sans-serif" }}>
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COLLECTIONS */}
      <section className="py-16 md:py-24 px-4" data-testid="section-collections" style={{ background: "#F5EFE0" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.3em] mb-3" style={{ color: "#C49A3C", fontFamily: "'DM Sans', sans-serif" }}>Explore</p>
            <h2 className="text-4xl md:text-5xl mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#2C2C2C", fontWeight: 400 }}>Our Collections</h2>
            <GoldDivider className="mt-4" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {collections.map((col, i) => (
              <div
                key={col.id}
                data-testid={`card-collection-${col.id}`}
                className="group relative overflow-hidden cursor-pointer"
                style={{ border: "1px solid #e8d9c0" }}
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={collectionImages[i]}
                    alt={col.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 transition-all duration-300" style={{ background: "rgba(0,0,0,0.2)" }} />
                  <div
                    className="absolute inset-0 transition-all duration-300 opacity-0 group-hover:opacity-100"
                    style={{ border: "3px solid #C49A3C", margin: "12px" }}
                  />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)" }}>
                  <h3 className="text-xl mb-3" style={{ fontFamily: "'Playfair Display', serif", color: "#F5EFE0", fontWeight: 600 }}>{col.name}</h3>
                  <Link href="/collections">
                    <button
                      data-testid={`btn-explore-${col.id}`}
                      className="text-xs uppercase tracking-widest px-5 py-2 transition-all duration-200"
                      style={{ background: "transparent", border: "1px solid #C49A3C", color: "#C49A3C", fontFamily: "'DM Sans', sans-serif" }}
                    >
                      Explore
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="py-16 md:py-24 px-4" data-testid="section-new-arrivals" style={{ background: "#faf7f2" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.3em] mb-3" style={{ color: "#C49A3C", fontFamily: "'DM Sans', sans-serif" }}>Just Arrived</p>
            <h2 className="text-4xl md:text-5xl mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#2C2C2C", fontWeight: 400 }}>New Arrivals</h2>
            <GoldDivider className="mt-4" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/new-arrivals">
              <button
                data-testid="btn-view-all-arrivals"
                className="px-10 py-3 text-xs uppercase tracking-widest border transition-all duration-300 hover:opacity-80"
                style={{ borderColor: "#7B1C2E", color: "#7B1C2E", fontFamily: "'DM Sans', sans-serif" }}
              >
                View All New Arrivals
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-16 md:py-24 px-4" data-testid="section-why" style={{ background: "#F5EFE0" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.3em] mb-3" style={{ color: "#C49A3C", fontFamily: "'DM Sans', sans-serif" }}>Our Promise</p>
            <h2 className="text-4xl md:text-5xl mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#2C2C2C", fontWeight: 400 }}>Why Choose Us</h2>
            <GoldDivider className="mt-4" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {whyItems.map((item, i) => (
              <div key={i} className="text-center p-6" style={{ border: "1px solid #e8d9c0", background: "#fff" }}>
                <div className="flex justify-center mb-4" style={{ color: "#C49A3C" }}>{item.icon}</div>
                <h3 className="text-lg mb-3" style={{ fontFamily: "'Playfair Display', serif", color: "#2C2C2C", fontWeight: 600 }}>{item.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#666", fontFamily: "'DM Sans', sans-serif" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 md:py-24 px-4" data-testid="section-testimonials" style={{ background: "#faf7f2" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.3em] mb-3" style={{ color: "#C49A3C", fontFamily: "'DM Sans', sans-serif" }}>Reviews</p>
            <h2 className="text-4xl md:text-5xl mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#2C2C2C", fontWeight: 400 }}>Loved Across India</h2>
            <GoldDivider className="mt-4" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div
                key={i}
                data-testid={`card-testimonial-${i}`}
                className="p-8"
                style={{ background: "#fff", border: "1px solid #e8d9c0" }}
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, s) => (
                    <Star key={s} size={14} style={{ color: "#C49A3C", fill: "#C49A3C" }} />
                  ))}
                </div>
                <p className="text-sm leading-relaxed mb-6 italic" style={{ color: "#555", fontFamily: "'Playfair Display', serif" }}>
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold"
                    style={{ background: "#7B1C2E", color: "#F5EFE0" }}>
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: "#2C2C2C", fontFamily: "'DM Sans', sans-serif" }}>{t.name}</p>
                    <p className="text-xs" style={{ color: "#999" }}>{t.city}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOOKBOOK */}
      <section className="py-16 md:py-24 px-4" data-testid="section-lookbook" style={{ background: "#F5EFE0" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-4xl md:text-5xl mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#2C2C2C", fontWeight: 400 }}>Wear It Your Way</h2>
            <GoldDivider className="mt-4" />
          </div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            {lookbookImages.map((img, i) => (
              <div
                key={i}
                data-testid={`img-lookbook-${i}`}
                className="group relative overflow-hidden aspect-square cursor-pointer"
              >
                <img src={img} alt="Lookbook" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "rgba(123,28,46,0.5)" }}>
                  <div className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center">
                    <span style={{ color: "#fff", fontSize: "18px" }}>+</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
