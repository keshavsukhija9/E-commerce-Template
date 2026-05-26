import { useState } from "react";
import { GoldDivider } from "@/components/GoldDivider";
import { Mail, MessageCircle, Clock } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  }

  return (
    <div className="pt-16 md:pt-20 min-h-screen" style={{ background: "#faf7f2" }}>
      <div className="py-16 text-center" style={{ background: "#F5EFE0", borderBottom: "1px solid #e8d9c0" }}>
        <p className="text-xs uppercase tracking-[0.3em] mb-3" style={{ color: "#C49A3C", fontFamily: "'DM Sans', sans-serif" }}>Reach Out</p>
        <h1 className="text-4xl md:text-5xl mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#2C2C2C", fontWeight: 400 }}>
          Contact Us
        </h1>
        <GoldDivider className="mt-4 max-w-xs mx-auto" />
      </div>

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Info */}
          <div>
            <p className="text-xs uppercase tracking-widest mb-4" style={{ color: "#C49A3C", fontFamily: "'DM Sans', sans-serif" }}>We'd Love to Hear From You</p>
            <h2 className="text-3xl mb-6" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#2C2C2C", fontWeight: 400 }}>
              Get in Touch
            </h2>
            <p className="text-sm leading-relaxed mb-8" style={{ color: "#666", fontFamily: "'DM Sans', sans-serif" }}>
              Have a question about an order, need help choosing the right suit, or just want to say hello? We're here for you — real people, real help.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center flex-shrink-0" style={{ background: "#F5EFE0", border: "1px solid #e8d9c0" }}>
                  <Mail size={18} style={{ color: "#C49A3C" }} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest mb-1" style={{ color: "#999", fontFamily: "'DM Sans', sans-serif" }}>Email</p>
                  <p className="text-sm" style={{ color: "#2C2C2C", fontFamily: "'DM Sans', sans-serif" }}>care@sukhijaethnic.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center flex-shrink-0" style={{ background: "#F5EFE0", border: "1px solid #e8d9c0" }}>
                  <MessageCircle size={18} style={{ color: "#C49A3C" }} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest mb-1" style={{ color: "#999", fontFamily: "'DM Sans', sans-serif" }}>WhatsApp</p>
                  <a
                    href="https://wa.me/919999999999"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm hover:underline"
                    style={{ color: "#25D366", fontFamily: "'DM Sans', sans-serif" }}
                  >
                    Chat with us on WhatsApp
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center flex-shrink-0" style={{ background: "#F5EFE0", border: "1px solid #e8d9c0" }}>
                  <Clock size={18} style={{ color: "#C49A3C" }} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest mb-1" style={{ color: "#999", fontFamily: "'DM Sans', sans-serif" }}>Support Hours</p>
                  <p className="text-sm" style={{ color: "#2C2C2C", fontFamily: "'DM Sans', sans-serif" }}>Mon – Sat, 10:00 AM – 7:00 PM IST</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="p-8" style={{ background: "#fff", border: "1px solid #e8d9c0" }}>
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <div className="w-14 h-14 flex items-center justify-center mb-4" style={{ background: "#F5EFE0", border: "1px solid #C49A3C" }}>
                  <Mail size={24} style={{ color: "#C49A3C" }} />
                </div>
                <h3 className="text-2xl mb-3" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#2C2C2C" }}>Message Received!</h3>
                <p className="text-sm" style={{ color: "#666", fontFamily: "'DM Sans', sans-serif" }}>
                  Thank you for reaching out. We'll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-xs uppercase tracking-wider px-5 py-2 border"
                  style={{ borderColor: "#7B1C2E", color: "#7B1C2E", fontFamily: "'DM Sans', sans-serif" }}
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs uppercase tracking-wider mb-2" style={{ color: "#999", fontFamily: "'DM Sans', sans-serif" }}>Your Name</label>
                  <input
                    data-testid="input-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    placeholder="Priya Sharma"
                    className="w-full px-4 py-3 text-sm outline-none transition-all"
                    style={{ border: "1px solid #e8d9c0", fontFamily: "'DM Sans', sans-serif", background: "#faf7f2" }}
                    onFocus={(e) => { e.currentTarget.style.borderColor = "#C49A3C"; }}
                    onBlur={(e) => { e.currentTarget.style.borderColor = "#e8d9c0"; }}
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider mb-2" style={{ color: "#999", fontFamily: "'DM Sans', sans-serif" }}>Email Address</label>
                  <input
                    data-testid="input-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                    placeholder="priya@example.com"
                    className="w-full px-4 py-3 text-sm outline-none transition-all"
                    style={{ border: "1px solid #e8d9c0", fontFamily: "'DM Sans', sans-serif", background: "#faf7f2" }}
                    onFocus={(e) => { e.currentTarget.style.borderColor = "#C49A3C"; }}
                    onBlur={(e) => { e.currentTarget.style.borderColor = "#e8d9c0"; }}
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider mb-2" style={{ color: "#999", fontFamily: "'DM Sans', sans-serif" }}>Subject</label>
                  <select
                    data-testid="input-subject"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    required
                    className="w-full px-4 py-3 text-sm outline-none transition-all"
                    style={{ border: "1px solid #e8d9c0", fontFamily: "'DM Sans', sans-serif", background: "#faf7f2", color: form.subject ? "#2C2C2C" : "#999" }}
                  >
                    <option value="">Select a subject</option>
                    <option value="order">Order Status</option>
                    <option value="return">Return / Exchange</option>
                    <option value="product">Product Query</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider mb-2" style={{ color: "#999", fontFamily: "'DM Sans', sans-serif" }}>Message</label>
                  <textarea
                    data-testid="input-message"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                    rows={5}
                    placeholder="How can we help you?"
                    className="w-full px-4 py-3 text-sm outline-none resize-none transition-all"
                    style={{ border: "1px solid #e8d9c0", fontFamily: "'DM Sans', sans-serif", background: "#faf7f2" }}
                    onFocus={(e) => { e.currentTarget.style.borderColor = "#C49A3C"; }}
                    onBlur={(e) => { e.currentTarget.style.borderColor = "#e8d9c0"; }}
                  />
                </div>
                <button
                  data-testid="button-submit"
                  type="submit"
                  className="w-full py-3 text-sm uppercase tracking-widest transition-all duration-200 hover:opacity-90"
                  style={{ background: "#7B1C2E", color: "#F5EFE0", fontFamily: "'DM Sans', sans-serif" }}
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
