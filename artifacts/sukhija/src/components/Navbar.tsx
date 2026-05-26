import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Search, Heart, ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Collections", href: "/collections" },
  { label: "New Arrivals", href: "/new-arrivals" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { count } = useCart();
  const { wishlist } = useWishlist();
  const [location] = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <nav
      data-testid="navbar"
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: "#F5EFE0",
        boxShadow: scrolled ? "0 2px 20px rgba(44,44,44,0.12)" : "none",
        borderBottom: scrolled ? "1px solid #e8d9c0" : "1px solid transparent",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/">
            <span
              data-testid="link-logo"
              className="text-lg md:text-2xl cursor-pointer leading-tight"
              style={{ fontFamily: "'Cormorant Garamond', serif", color: "#C49A3C", fontWeight: 600, letterSpacing: "0.02em" }}
            >
              Sukhija's<br className="hidden md:block" />
              <span className="md:text-sm tracking-widest uppercase" style={{ fontSize: "0.6em" }}>Ethnic Collection</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>
                  <span
                    data-testid={`link-nav-${link.label.toLowerCase().replace(" ", "-")}`}
                    className="text-xs uppercase tracking-widest cursor-pointer transition-colors duration-200"
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      color: location === link.href ? "#7B1C2E" : "#2C2C2C",
                      fontWeight: location === link.href ? 600 : 400,
                      borderBottom: location === link.href ? "1px solid #C49A3C" : "1px solid transparent",
                      paddingBottom: "2px",
                    }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLSpanElement).style.color = "#7B1C2E"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLSpanElement).style.color = location === link.href ? "#7B1C2E" : "#2C2C2C"; }}
                  >
                    {link.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          {/* Icons */}
          <div className="flex items-center gap-3 md:gap-4">
            <button data-testid="btn-search" className="p-2 hover:opacity-70 transition-opacity" style={{ color: "#2C2C2C" }}>
              <Search size={18} />
            </button>
            <Link href="/wishlist">
              <button data-testid="btn-wishlist" className="relative p-2 hover:opacity-70 transition-opacity" style={{ color: "#2C2C2C" }}>
                <Heart size={18} />
                {wishlist.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-xs flex items-center justify-center"
                    style={{ background: "#7B1C2E", color: "#F5EFE0", fontSize: "9px" }}>
                    {wishlist.length}
                  </span>
                )}
              </button>
            </Link>
            <Link href="/cart">
              <button data-testid="btn-cart" className="relative p-2 hover:opacity-70 transition-opacity" style={{ color: "#2C2C2C" }}>
                <ShoppingBag size={18} />
                {count > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-xs flex items-center justify-center"
                    style={{ background: "#7B1C2E", color: "#F5EFE0", fontSize: "9px" }}>
                    {count}
                  </span>
                )}
              </button>
            </Link>
            {/* Hamburger */}
            <button
              data-testid="btn-menu-toggle"
              className="md:hidden p-2"
              style={{ color: "#2C2C2C" }}
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t" style={{ background: "#F5EFE0", borderColor: "#e8d9c0" }}>
          <ul className="flex flex-col py-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>
                  <span
                    className="block px-6 py-3 text-xs uppercase tracking-widest cursor-pointer"
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      color: location === link.href ? "#7B1C2E" : "#2C2C2C",
                      fontWeight: location === link.href ? 600 : 400,
                    }}
                  >
                    {link.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
