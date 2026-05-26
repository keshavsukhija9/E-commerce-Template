import { Link } from "wouter";
import { Minus, Plus, Trash2, ShieldCheck } from "lucide-react";
import { GoldDivider } from "@/components/GoldDivider";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

const GST_RATE = 0.05;

export default function Cart() {
  const { items, removeFromCart, updateQuantity, total } = useCart();
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const gst = Math.round(total * GST_RATE);
  const shipping = total >= 999 || total === 0 ? 0 : 99;
  const grandTotal = total + gst + shipping;

  return (
    <div className="pt-16 md:pt-20 min-h-screen" style={{ background: "#faf7f2" }}>
      <div className="py-12 text-center" style={{ background: "#F5EFE0", borderBottom: "1px solid #e8d9c0" }}>
        <h1 className="text-4xl md:text-5xl mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#2C2C2C", fontWeight: 400 }}>
          Your Cart
        </h1>
        <GoldDivider className="max-w-xs mx-auto" />
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10">
        {items.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-4xl mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#ccc" }}>Your cart is empty</p>
            <p className="text-sm mb-8" style={{ color: "#999", fontFamily: "'DM Sans', sans-serif" }}>
              Discover our curated collection of ethnic suits
            </p>
            <Link href="/collections">
              <button
                data-testid="btn-continue-shopping"
                className="px-8 py-3 text-xs uppercase tracking-widest"
                style={{ background: "#7B1C2E", color: "#F5EFE0", fontFamily: "'DM Sans', sans-serif" }}
              >
                Explore Collections
              </button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs uppercase tracking-widest" style={{ color: "#999", fontFamily: "'DM Sans', sans-serif" }}>
                  {items.length} {items.length === 1 ? "item" : "items"} in your cart
                </p>
                <Link href="/collections">
                  <span className="text-xs cursor-pointer hover:underline" style={{ color: "#C49A3C", fontFamily: "'DM Sans', sans-serif" }}>
                    Continue Shopping
                  </span>
                </Link>
              </div>

              {items.map((item) => (
                <div
                  key={item.id}
                  data-testid={`row-cart-${item.id}`}
                  className="flex gap-4 p-4"
                  style={{ background: "#fff", border: "1px solid #e8d9c0" }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-24 object-cover flex-shrink-0"
                    style={{ border: "1px solid #e8d9c0" }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs uppercase tracking-wider mb-1" style={{ color: "#C49A3C", fontFamily: "'DM Sans', sans-serif" }}>
                      Ethnic Suit
                    </p>
                    <p className="text-sm font-medium mb-2 leading-snug" style={{ color: "#2C2C2C", fontFamily: "'Playfair Display', serif" }}>
                      {item.name}
                    </p>
                    <p className="text-base font-semibold mb-3" style={{ color: "#7B1C2E" }}>
                      ₹{item.price.toLocaleString("en-IN")}
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center border" style={{ borderColor: "#e8d9c0" }}>
                        <button
                          data-testid={`btn-qty-minus-${item.id}`}
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center transition-colors hover:bg-gray-50"
                          style={{ color: "#666" }}
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-8 text-center text-sm" style={{ color: "#2C2C2C", fontFamily: "'DM Sans', sans-serif" }}>
                          {item.quantity}
                        </span>
                        <button
                          data-testid={`btn-qty-plus-${item.id}`}
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center transition-colors hover:bg-gray-50"
                          style={{ color: "#666" }}
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <button
                        data-testid={`btn-remove-${item.id}`}
                        onClick={() => removeFromCart(item.id)}
                        className="p-1.5 transition-colors hover:opacity-70"
                        style={{ color: "#999" }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-sm font-semibold" style={{ color: "#7B1C2E" }}>
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div>
              {/* Trust Badge */}
              <div
                className="flex items-center gap-3 p-4 mb-4"
                style={{ background: "#F5EFE0", border: "1px solid #C49A3C" }}
              >
                <ShieldCheck size={20} style={{ color: "#C49A3C" }} />
                <span className="text-xs uppercase tracking-wider" style={{ color: "#2C2C2C", fontFamily: "'DM Sans', sans-serif" }}>
                  100% Secure Checkout
                </span>
              </div>

              <div className="p-6" style={{ background: "#fff", border: "1px solid #e8d9c0" }}>
                <h3 className="text-lg mb-5" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#2C2C2C", fontWeight: 500 }}>
                  Order Summary
                </h3>

                <div className="space-y-3 mb-5">
                  <div className="flex justify-between text-sm" style={{ color: "#666", fontFamily: "'DM Sans', sans-serif" }}>
                    <span>Subtotal</span>
                    <span>₹{total.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-sm" style={{ color: "#666", fontFamily: "'DM Sans', sans-serif" }}>
                    <span>GST (5%)</span>
                    <span>₹{gst.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-sm" style={{ color: "#666", fontFamily: "'DM Sans', sans-serif" }}>
                    <span>Shipping</span>
                    <span style={{ color: shipping === 0 ? "#16a34a" : "#2C2C2C" }}>
                      {shipping === 0 ? "Free" : `₹${shipping}`}
                    </span>
                  </div>
                  {shipping > 0 && (
                    <p className="text-xs" style={{ color: "#C49A3C", fontFamily: "'DM Sans', sans-serif" }}>
                      Add ₹{(999 - total).toLocaleString("en-IN")} more for free shipping
                    </p>
                  )}
                </div>

                <div className="border-t pt-4 mb-6" style={{ borderColor: "#e8d9c0" }}>
                  <div className="flex justify-between text-base font-semibold" style={{ color: "#2C2C2C", fontFamily: "'Cormorant Garamond', serif" }}>
                    <span>Total</span>
                    <span style={{ color: "#7B1C2E" }}>₹{grandTotal.toLocaleString("en-IN")}</span>
                  </div>
                </div>

                {/* Payment Methods */}
                <div className="mb-6">
                  <p className="text-xs uppercase tracking-wider mb-3" style={{ color: "#999", fontFamily: "'DM Sans', sans-serif" }}>Payment Method</p>
                  <div className="space-y-2">
                    {[
                      { value: "upi", label: "UPI / Net Banking" },
                      { value: "card", label: "Credit / Debit Card" },
                      { value: "cod", label: "Cash on Delivery" },
                    ].map((method) => (
                      <label
                        key={method.value}
                        data-testid={`input-payment-${method.value}`}
                        className="flex items-center gap-3 cursor-pointer px-3 py-2.5 transition-all"
                        style={{
                          border: paymentMethod === method.value ? "1px solid #C49A3C" : "1px solid #e8d9c0",
                          background: paymentMethod === method.value ? "#F5EFE0" : "#fff",
                        }}
                      >
                        <input
                          type="radio"
                          name="payment"
                          value={method.value}
                          checked={paymentMethod === method.value}
                          onChange={() => setPaymentMethod(method.value)}
                          style={{ accentColor: "#7B1C2E" }}
                        />
                        <span className="text-sm" style={{ color: "#2C2C2C", fontFamily: "'DM Sans', sans-serif" }}>{method.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <button
                  data-testid="btn-checkout"
                  className="w-full py-4 text-sm uppercase tracking-widest font-medium transition-all duration-200 hover:opacity-90"
                  style={{ background: "#7B1C2E", color: "#F5EFE0", fontFamily: "'DM Sans', sans-serif" }}
                >
                  Proceed to Checkout
                </button>

                <div className="flex justify-center gap-3 mt-4 flex-wrap">
                  {["UPI", "Visa", "MC", "RuPay", "COD"].map((p) => (
                    <span key={p} className="px-2 py-1 text-xs border" style={{ borderColor: "#e8d9c0", color: "#999" }}>{p}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
