import { Link } from "wouter";
import { Mail, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer style={{ background: "#2C2C2C", color: "#F5EFE0" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3
              className="text-2xl mb-2"
              style={{ fontFamily: "'Cormorant Garamond', serif", color: "#C49A3C", fontWeight: 600 }}
            >
              Sukhija's Ethnic Collection
            </h3>
            <p className="text-xs uppercase tracking-widest mb-4" style={{ color: "#C49A3C" }}>
              Woven in Tradition. Worn with Pride.
            </p>
            <p className="text-sm leading-relaxed mb-6" style={{ color: "#a8a8a8" }}>
              Bringing the finest semi-stitched ladies suits to women across India. Premium fabric, authentic craftsmanship, delivered to your doorstep.
            </p>
            <div className="flex gap-3">
              <a
                href="mailto:care@sukhijaethnic.com"
                className="flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-wider border transition-all duration-200 hover:bg-white/10"
                style={{ borderColor: "#C49A3C", color: "#C49A3C", fontFamily: "'DM Sans', sans-serif" }}
              >
                <Mail size={14} />
                Email Us
              </a>
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-wider transition-all duration-200"
                style={{ background: "#25D366", color: "#fff", fontFamily: "'DM Sans', sans-serif" }}
              >
                <MessageCircle size={14} />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs uppercase tracking-widest mb-5" style={{ color: "#C49A3C", fontFamily: "'DM Sans', sans-serif" }}>
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Collections", href: "/collections" },
                { label: "New Arrivals", href: "/new-arrivals" },
                { label: "About Us", href: "/about" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span className="text-sm cursor-pointer transition-colors duration-200 hover:text-white" style={{ color: "#a8a8a8", fontFamily: "'DM Sans', sans-serif" }}>
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="text-xs uppercase tracking-widest mb-5" style={{ color: "#C49A3C", fontFamily: "'DM Sans', sans-serif" }}>
              Policies
            </h4>
            <ul className="space-y-3">
              {["FAQs", "Shipping Policy", "Return Policy", "Privacy Policy"].map((item) => (
                <li key={item}>
                  <span className="text-sm cursor-pointer transition-colors duration-200 hover:text-white" style={{ color: "#a8a8a8", fontFamily: "'DM Sans', sans-serif" }}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-10 mb-6 h-px" style={{ background: "#3c3c3c" }} />

        {/* Payment & Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-wrap justify-center">
            <span className="text-xs" style={{ color: "#666" }}>We accept:</span>
            {["UPI", "Visa", "Mastercard", "RuPay", "COD"].map((p) => (
              <span
                key={p}
                className="px-2 py-1 text-xs border rounded"
                style={{ borderColor: "#444", color: "#a8a8a8", fontFamily: "'DM Sans', sans-serif" }}
              >
                {p}
              </span>
            ))}
          </div>
          <div className="text-center md:text-right">
            <p className="text-xs mb-1" style={{ color: "#666" }}>Made with love in India 🇮🇳</p>
            <p className="text-xs" style={{ color: "#555" }}>© 2025 Sukhija's Ethnic Collection. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
