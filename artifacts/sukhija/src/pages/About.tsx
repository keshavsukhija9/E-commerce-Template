import { GoldDivider } from "@/components/GoldDivider";
import { Heart, Award, Users } from "lucide-react";

const values = [
  { icon: <Heart size={28} />, title: "Authenticity", desc: "Every piece we offer is rooted in the rich traditions of Indian textile craftsmanship. We source only genuine fabrics and authentic prints." },
  { icon: <Award size={28} />, title: "Quality", desc: "Each suit is carefully inspected before it reaches you. We believe you deserve nothing less than the finest — in fabric, in finish, in feel." },
  { icon: <Users size={28} />, title: "Inclusivity", desc: "Our semi-stitched suits are designed for every woman — every size, every shape, every style. Because Indian fashion belongs to all." },
];

export default function About() {
  return (
    <div className="pt-16 md:pt-20 min-h-screen" style={{ background: "#faf7f2" }}>
      {/* Header */}
      <div className="py-16 text-center" style={{ background: "#F5EFE0", borderBottom: "1px solid #e8d9c0" }}>
        <p className="text-xs uppercase tracking-[0.3em] mb-3" style={{ color: "#C49A3C", fontFamily: "'DM Sans', sans-serif" }}>Who We Are</p>
        <h1 className="text-4xl md:text-5xl mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#2C2C2C", fontWeight: 400 }}>
          Our Story
        </h1>
        <GoldDivider className="mt-4 max-w-xs mx-auto" />
      </div>

      {/* Story Section */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <p className="text-xs uppercase tracking-widest mb-4" style={{ color: "#C49A3C", fontFamily: "'DM Sans', sans-serif" }}>A Family's Passion</p>
            <h2 className="text-3xl md:text-4xl mb-6" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#2C2C2C", fontWeight: 400 }}>
              Woven from Generations of Love
            </h2>
            <p className="text-base leading-relaxed mb-4" style={{ color: "#555", fontFamily: "'DM Sans', sans-serif" }}>
              Sukhija's Ethnic Collection was born from a deep, generational love for Indian textile heritage. What began as a family's passion for hand-selecting the finest fabrics — from the cotton fields of Rajasthan to the silk looms of Banaras — grew into a mission to bring that same care and authenticity to women across India.
            </p>
            <p className="text-base leading-relaxed" style={{ color: "#555", fontFamily: "'DM Sans', sans-serif" }}>
              We believe that every Indian woman deserves to wear something that feels crafted for her — not mass-produced. Our semi-stitched suits let you choose your own tailor, your own fit, your own expression of tradition. We handle the fabric, the artistry, the sourcing. You bring the you.
            </p>
          </div>
          <div className="aspect-[4/5] overflow-hidden" style={{ border: "1px solid #e8d9c0" }}>
            <img
              src="https://images.unsplash.com/photo-1571203238827-4e3a00bdbad5?q=80&w=800&auto=format&fit=crop"
              alt="Our Story"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Divider */}
        <GoldDivider className="mb-16 max-w-sm mx-auto" />

        {/* Values */}
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.3em] mb-3" style={{ color: "#C49A3C", fontFamily: "'DM Sans', sans-serif" }}>What We Stand For</p>
          <h2 className="text-3xl md:text-4xl" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#2C2C2C", fontWeight: 400 }}>
            Our Values
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((v, i) => (
            <div
              key={i}
              data-testid={`card-value-${i}`}
              className="text-center p-8"
              style={{ background: "#fff", border: "1px solid #e8d9c0" }}
            >
              <div className="flex justify-center mb-5" style={{ color: "#C49A3C" }}>{v.icon}</div>
              <h3 className="text-xl mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "#2C2C2C", fontWeight: 600 }}>{v.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "#666", fontFamily: "'DM Sans', sans-serif" }}>{v.desc}</p>
            </div>
          ))}
        </div>

        {/* Quote */}
        <div className="mt-20 py-16 px-8 text-center" style={{ background: "#7B1C2E" }}>
          <p className="text-xs uppercase tracking-[0.3em] mb-6" style={{ color: "#C49A3C", fontFamily: "'DM Sans', sans-serif" }}>Our Promise</p>
          <blockquote
            className="text-2xl md:text-3xl lg:text-4xl leading-relaxed"
            style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F5EFE0", fontWeight: 300, fontStyle: "italic" }}
          >
            "We don't just sell suits. We carry forward a tradition — stitch by stitch, woman by woman, generation by generation."
          </blockquote>
          <GoldDivider className="mt-8 max-w-xs mx-auto" />
        </div>
      </div>
    </div>
  );
}
